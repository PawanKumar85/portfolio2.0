FROM php:8.3-apache

WORKDIR /var/www/html

COPY server/theme/pawan-portfolio/assets ./assets
COPY server/theme/pawan-portfolio/index.php ./theme.php
COPY render-entry.php ./index.php

EXPOSE 10000

CMD ["sh", "-c", "sed -i \"s/80/${PORT:-80}/g\" /etc/apache2/ports.conf /etc/apache2/sites-available/000-default.conf && exec apache2-foreground"]
