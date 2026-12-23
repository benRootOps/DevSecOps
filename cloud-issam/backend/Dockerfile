FROM python:3.10-slim

WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# 1. Copie le cache qui est maintenant dans le projet
COPY deps/ /deps
COPY backend/requirements.txt .

# 2. Installe depuis le cache local
RUN pip install --no-index --find-links=/deps -r requirements.txt

# Supprime le cache pour alléger l’image
RUN rm -rf /deps

# 4. Copie le code
COPY backend/ .

# 5. User non-root + collectstatic
RUN groupadd -r appuser && useradd -r -g appuser appuser
RUN mkdir /app/staticfiles && chown -R appuser:appuser /app
USER appuser

EXPOSE 8000
CMD ["python","manage.py","runserver", "0.0.0.0:8000"]