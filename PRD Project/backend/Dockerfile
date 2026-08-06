FROM python:3.12-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

# Install dependencies
COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

# Copy project files
COPY . /app/

# Railway injects PORT at runtime; default to 8000 for local docker-compose use.
ENV PORT=8000
EXPOSE 8000

# Run migrations, seed data, collect static files, then start gunicorn.
CMD python manage.py migrate --noinput && \
    python init_db.py && \
    python manage.py collectstatic --noinput && \
    gunicorn core.wsgi:application --bind 0.0.0.0:$PORT --workers 3
