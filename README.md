# St School - MySQL Authentication Project

A modern student authentication system built with **Node.js**, **Express**, **MySQL**, and **EJS** templates.

## 🚀 Features

- ✅ User Signup with validation
- 🔑 User Login functionality
- 📝 EJS templating engine
- 🎨 Beautiful, responsive UI
- 💾 MySQL database storage
- ⚡ Fast Express server
- 🔐 Password hashing with bcryptjs

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm

## 🗄️ Database Setup

### 1. Install MySQL

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
sudo systemctl enable mysql
```

**macOS (with Homebrew):**
```bash
brew install mysql
brew services start mysql
```

**Windows:**
Download from [MySQL official website](https://dev.mysql.com/downloads/mysql/)

### 2. Create Database

Run the provided SQL script:
```bash
mysql -u root -p < database.sql
```

Or manually create the database:
```sql
CREATE DATABASE st-school;
USE st-school;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 3. Configure Environment Variables

Update the `.env` file with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=st-school
DB_PORT=3306
```

## 📦 Installation

1. **Install dependencies:**
```bash
npm install
```

## 🏃 Running the Project

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will run on `http://localhost:3000`

## 📍 Available Routes

- **Home:** `http://localhost:3000/` - Landing page
- **Signup:** `http://localhost:3000/signup` - Create new account
- **Login:** `http://localhost:3000/login` - Login to account
- **Users API:** `http://localhost:3000/users` - View all registered users (JSON)

## 📁 Project Structure

```
st-school/
├── app.js                    # Main application entry point
├── database.sql              # MySQL database setup script
├── .env                      # Environment variables
├── package.json              # Dependencies
├── README.md                 # Documentation
├── controllers/
│   ├── authController.js     # Signup/Login logic
│   └── userController.js     # User operations
├── helpers/
│   ├── database.js           # MySQL database operations
│   ├── db.js                 # MySQL connection setup
│   └── validators.js         # Validation functions
├── middleware/
├── routes/
│   ├── auth.js               # Authentication routes
│   └── users.js              # User management routes
├── views/                    # EJS templates
├── public/                   # CSS, JS, images
└── data/                     # (Legacy JSON storage - no longer used)
```

## 🔐 Default Test Credentials

Once you create an account, you can use those credentials to login.

**Example:**
- Email: `student@school.com`
- Password: `password123`

## ⚙️ Technologies Used

- **Express.js** - Web framework
- **MySQL2** - MySQL database driver
- **EJS** - Embedded JavaScript templating
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables
- **Nodemon** - Development auto-reload

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | MySQL host | `localhost` |
| `DB_USER` | MySQL username | `root` |
| `DB_PASSWORD` | MySQL password | `''` |
| `DB_NAME` | Database name | `st-school` |
| `DB_PORT` | MySQL port | `3306` |
| `PORT` | Server port | `3000` |

## 📝 Notes

⚠️ **Security Note:** Never commit your `.env` file to version control. Add it to `.gitignore`.

⚠️ **Production:** For production deployment, use environment variables and ensure your MySQL server is properly secured.

## 🚀 Future Enhancements

- [ ] Session management with express-session
- [ ] JWT authentication tokens
- [ ] Email verification
- [ ] Password reset functionality
- [ ] User profile management
- [ ] Admin dashboard
- [ ] API rate limiting
- [ ] Input sanitization middleware

---

**Created:** March 26, 2026
**Version:** 2.0.0 (MySQL)