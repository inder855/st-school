# MySQL Database Setup Instructions

## Quick Setup (No Password)

If your MySQL installation doesn't require a password, run:

```bash
# Start MySQL service (if not running)
sudo systemctl start mysql  # Linux
# OR
brew services start mysql   # macOS

# Create database
mysql -u root << 'EOF'
CREATE DATABASE IF NOT EXISTS `st-school` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `st-school`;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX IF NOT EXISTS idx_email ON `users` (`email`);
EOF
```

## Setup with Password

If your MySQL has a password, run:

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS \`st-school\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
mysql -u root -p st-school < database.sql
```

## Alternative: Use the SQL File

```bash
mysql -u root -p < database.sql
```

## Update .env File

After creating the database, update your `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password  # Leave empty if no password
DB_NAME=st-school
DB_PORT=3306
```

## Test Connection

Once setup is complete, run:

```bash
npm run dev
```

You should see:
```
✅ MySQL Database connected successfully
✅ Database tables initialized successfully
✅ Server running on http://localhost:3000
```