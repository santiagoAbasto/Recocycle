# ===========================================================
# 🐘 PHP + Composer + DomPDF completo para Laravel 12.x
# ===========================================================

FROM php:8.3-fpm

# -----------------------------------------------------------
# 🧩 Instalar dependencias necesarias del sistema
# -----------------------------------------------------------
RUN apt-get update && apt-get install -y \
    git unzip libpq-dev libzip-dev libicu-dev \
    libpng-dev libjpeg-dev libfreetype6-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install pdo pdo_pgsql intl zip gd

# -----------------------------------------------------------
# 🎵 Instalar Composer
# -----------------------------------------------------------
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# -----------------------------------------------------------
# ⚙️ Configuración general de PHP
# -----------------------------------------------------------
ENV COMPOSER_ALLOW_SUPERUSER=1

# Aumentar límites de memoria y ejecución para generar PDFs grandes
RUN echo "memory_limit=512M" > /usr/local/etc/php/conf.d/memory_limit.ini \
    && echo "upload_max_filesize=50M" > /usr/local/etc/php/conf.d/uploads.ini \
    && echo "post_max_size=50M" > /usr/local/etc/php/conf.d/post.ini \
    && echo "max_execution_time=120" > /usr/local/etc/php/conf.d/max_exec.ini

# -----------------------------------------------------------
# 📂 Directorio de trabajo
# -----------------------------------------------------------
WORKDIR /var/www/html

# -----------------------------------------------------------
# ✅ Extensiones y librerías listas
# -----------------------------------------------------------
# gd       → para imágenes
# intl     → para fechas y localización
# zip      → para DomPDF
# pdo_pgsql→ para PostgreSQL
