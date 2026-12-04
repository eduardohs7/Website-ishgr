"""SMTP email backend with optional explicit EHLO/HELO hostname."""
from django.conf import settings
from django.core.mail.backends.smtp import EmailBackend as DjangoSMTPEmailBackend


class ConfiguredSMTPEmailBackend(DjangoSMTPEmailBackend):
    """Pass EMAIL_HELO_HOST as smtplib local_hostname when configured."""

    def open(self):
        if self.connection:
            return False
        helo_host = (getattr(settings, "EMAIL_HELO_HOST", "") or "").strip()
        if not helo_host:
            return super().open()

        connection_params = {"local_hostname": helo_host}
        if self.timeout is not None:
            connection_params["timeout"] = self.timeout
        if self.use_ssl:
            connection_params["context"] = self.ssl_context
        try:
            self.connection = self.connection_class(
                self.host, self.port, **connection_params
            )
            if not self.use_ssl and self.use_tls:
                self.connection.starttls(context=self.ssl_context)
            if self.username and self.password:
                self.connection.login(self.username, self.password)
            return True
        except OSError:
            if not self.fail_silently:
                raise
