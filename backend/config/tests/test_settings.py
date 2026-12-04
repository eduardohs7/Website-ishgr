import base64
import os
import secrets
import subprocess
import sys
import tempfile
from pathlib import Path
from unittest.mock import MagicMock, patch

from django.core.exceptions import ImproperlyConfigured
from django.test import SimpleTestCase, override_settings

from config.mail import ConfiguredSMTPEmailBackend
from config.settings.environment import database_settings, development_secret_key


class EnvironmentTests(SimpleTestCase):
    def test_static_root_requires_an_absolute_path_when_configured(self):
        backend = Path(__file__).resolve().parents[2]
        default = backend / ".local" / "static"
        absolute = backend.parent / "staticfiles"
        for value, expected in (
            (None, default), (str(absolute), absolute),
            ("", None), ("   ", None), (".", None), ("relative/static", None),
        ):
            with self.subTest(value=value):
                env = os.environ.copy()
                env.pop("CHAGS_STATIC_ROOT", None)
                if value is not None:
                    env["CHAGS_STATIC_ROOT"] = value
                result = subprocess.run(
                    [sys.executable, "-c", "from config.settings.base import STATIC_ROOT; print(STATIC_ROOT)"],
                    cwd=backend, env=env, capture_output=True, text=True, timeout=10,
                )
                if expected is None:
                    self.assertNotEqual(result.returncode, 0)
                    self.assertIn("ImproperlyConfigured: CHAGS_STATIC_ROOT", result.stderr)
                else:
                    self.assertEqual(result.returncode, 0, result.stderr)
                    self.assertEqual(result.stdout.strip(), str(expected))

    def test_development_key_is_private_random_and_persistent(self):
        with tempfile.TemporaryDirectory() as directory:
            with patch.dict(os.environ, {"CHAGS_SECRET_KEY": ""}):
                first = development_secret_key(Path(directory))
                second = development_secret_key(Path(directory))
            self.assertEqual(first, second)
            self.assertGreaterEqual(len(first), 50)
            path = Path(directory) / ".local" / "django-secret-key"
            if os.name != "nt":
             self.assertEqual(path.stat().st_mode & 0o777, 0o600)

    def test_production_database_requires_configuration_and_tls(self):
        with patch.dict(os.environ, {}, clear=True):
            with self.assertRaisesMessage(ImproperlyConfigured, "CHAGS_DB_NAME"):
                database_settings(production=True)
        values = {
            "CHAGS_DB_NAME": "synthetic_test_database",
            "CHAGS_DB_USER": "synthetic_user",
            "CHAGS_DB_PASSWORD": "synthetic-not-a-real-secret",
            "CHAGS_DB_HOST": "database.example.org",
            "CHAGS_DB_SSLMODE": "disable",
        }
        with patch.dict(os.environ, values, clear=True):
            with self.assertRaisesMessage(ImproperlyConfigured, "TLS"):
                database_settings(production=True)

    def test_production_settings_fail_closed_without_a_secret(self):
        env = {key: value for key, value in os.environ.items() if not key.startswith("CHAGS_")}
        result = subprocess.run(
            [sys.executable, "-c", "import config.settings.production"],
            cwd=Path(__file__).resolve().parents[2],
            env=env,
            text=True,
            capture_output=True,
            timeout=10,
        )
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("Configure a variável CHAGS_SECRET_KEY", result.stderr)

    def test_production_requires_hosts_and_has_secure_defaults(self):
        env = {key: value for key, value in os.environ.items() if not key.startswith("CHAGS_")}
        env.update(
            CHAGS_SECRET_KEY=secrets.token_urlsafe(64),
            CHAGS_DB_NAME="synthetic_database",
            CHAGS_DB_USER="synthetic_user",
            CHAGS_DB_PASSWORD="synthetic-not-a-real-secret",
            CHAGS_DB_HOST="database.example.org",
            CHAGS_PUBLIC_URL="https://portal.example.org",
            CHAGS_EMAIL_HOST="smtp.example.org",
            CHAGS_DEFAULT_FROM_EMAIL="no-reply@example.org",
            CHAGS_MFA_ENCRYPTION_KEY=base64.urlsafe_b64encode(b"0" * 32).decode("ascii"),
        )
        script = (
            "import config.settings.production as s; "
            "assert not s.DEBUG; "
            "assert s.SESSION_COOKIE_SECURE and s.CSRF_COOKIE_SECURE; "
            "assert s.SECURE_SSL_REDIRECT; "
            "assert s.STAFF_MFA_REQUIRED; "
            "assert not hasattr(s, 'SECURE_PROXY_SSL_HEADER')"
        )
        for hosts, expected in (("", False), ("*", False), ("portal.example.org", True)):
            with self.subTest(hosts=hosts):
                env["CHAGS_ALLOWED_HOSTS"] = hosts
                result = subprocess.run(
                    [sys.executable, "-c", script],
                    cwd=Path(__file__).resolve().parents[2],
                    env=env,
                    capture_output=True,
                    timeout=10,
                )
                self.assertEqual(result.returncode == 0, expected)

    @override_settings(EMAIL_HELO_HOST="relay.example.org")
    def test_smtp_backend_uses_configured_helo_host(self):
        fake_conn = MagicMock()
        backend = ConfiguredSMTPEmailBackend(
            host="smtp.example.org",
            port=587,
            username="user@example.org",
            password="synthetic-not-a-real-secret",
            use_tls=True,
            timeout=10,
        )
        with patch.object(backend, "connection_class", return_value=fake_conn) as mock_cls:
            self.assertTrue(backend.open())
        mock_cls.assert_called_once_with(
            "smtp.example.org", 587, local_hostname="relay.example.org", timeout=10
        )
        fake_conn.starttls.assert_called_once()
        fake_conn.login.assert_called_once_with("user@example.org", "synthetic-not-a-real-secret")
