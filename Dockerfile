FROM python:3.12-slim-trixie@sha256:5b5fe805d367f8f5a359ded6ab2652b7f9a206453ee6ee789c0045ba6ec15016

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    DJANGO_SETTINGS_MODULE=config.settings.production \
    CHAGS_STATIC_ROOT=/app/staticfiles
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates postgresql-client-17 \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --gid 10001 chags \
    && useradd --uid 10001 --gid chags --no-create-home --shell /usr/sbin/nologin chags

COPY backend/requirements.txt /app/backend/requirements.txt
RUN --mount=type=secret,id=pip_ca_bundle,target=/etc/ssl/certs/ca-certificates.crt \
    PIP_CERT=/etc/ssl/certs/ca-certificates.crt python -m pip install --no-cache-dir --require-hashes -r backend/requirements.txt

# O .dockerignore inclui apenas o backend e os arquivos públicos do portal.
COPY . .

# Com as configurações de base, o collectstatic coleta apenas arquivos públicos, sem iniciar um banco de dados nem criar chaves locais.
RUN chmod -R a+rX /app \
    && python backend/manage.py collectstatic --noinput --settings=config.settings.base \
    && install -d -m 0700 -o chags -g chags /app/backend/.local

USER 10001:10001
EXPOSE 8001
CMD ["gunicorn", "--chdir", "backend", "--bind", "0.0.0.0:8001", "config.wsgi:application"]
