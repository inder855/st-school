#!/bin/bash

# St School Database Setup Script
echo "🏫 St School Database Setup"
echo "============================"

# Check if MySQL is installed
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL first."
    echo ""
    echo "Ubuntu/Debian:"
    echo "  sudo apt update && sudo apt install mysql-server"
    echo ""
    echo "macOS:"
    echo "  brew install mysql && brew services start mysql"
    echo ""
    echo "Windows:"
    echo "  Download from: https://dev.mysql.com/downloads/mysql/"
    exit 1
fi

# Check if MySQL service is running
if ! pgrep mysqld > /dev/null; then
    echo "⚠️  MySQL service is not running. Starting MySQL..."
    if command -v systemctl &> /dev/null; then
        sudo systemctl start mysql
    elif command -v brew &> /dev/null; then
        brew services start mysql
    else
        echo "❌ Please start MySQL service manually"
        exit 1
    fi
fi

echo "✅ MySQL is running"

# Create database
echo "📦 Creating database 'st-school'..."
mysql -u root -p << EOF
CREATE DATABASE IF NOT EXISTS \`st-school\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE \`st-school\`;

CREATE TABLE IF NOT EXISTS \`users\` (
  \`id\` INT AUTO_INCREMENT PRIMARY KEY,
  \`name\` VARCHAR(255) NOT NULL,
  \`email\` VARCHAR(255) UNIQUE NOT NULL,
  \`password\` VARCHAR(255) NOT NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX IF NOT EXISTS idx_email ON \`users\` (\`email\`);
EOF

if [ $? -eq 0 ]; then
    echo "✅ Database 'st-school' created successfully!"
    echo ""
    echo "🎉 Setup complete! You can now run:"
    echo "   npm run dev"
    echo ""
    echo "📍 Server will be available at: http://localhost:3000"
else
    echo "❌ Failed to create database. Please check your MySQL credentials."
    echo ""
    echo "💡 Manual setup:"
    echo "   mysql -u root -p"
    echo "   CREATE DATABASE st-school;"
    echo "   \\q"
    echo ""
    echo "Then run the SQL script:"
    echo "   mysql -u root -p st-school < database.sql"
fi