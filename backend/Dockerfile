FROM php:8.4-cli

RUN apt-get update && apt-get install -y \
    libzip-dev \
    zip \
    unzip \
    sqlite3 \
    libsqlite3-dev \
    && docker-php-ext-install pdo_sqlite zip

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /app
COPY . .

# Install dependencies if not already installed
RUN composer install --no-interaction --prefer-dist --optimize-autoloader || true

# Make artisan executable
RUN chmod +x artisan

# Create sqlite database file if it doesn't exist
RUN touch database/database.sqlite

CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=4000"]
