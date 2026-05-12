-- St School Database Setup
-- Run this script to create the database and tables

-- Create database
CREATE DATABASE IF NOT EXISTS `st-school`
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Use the database
USE `st-school`;

-- Create users table
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Optional: Create an index on email for faster lookups
CREATE INDEX idx_email ON `users` (`email`);

-- Optional: Insert a test user (password: 'password123')
-- Password hash generated using bcrypt with salt rounds 10
-- INSERT INTO `users` (`name`, `email`, `password`) VALUES
-- ('Test User', 'test@example.com', '$2a$10$example.hash.here');

-- Create students table
CREATE TABLE IF NOT EXISTS `students` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `student_id` VARCHAR(50) UNIQUE NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE,
  `phone` VARCHAR(20),
  `date_of_birth` DATE,
  `gender` ENUM('Male', 'Female', 'Other') NOT NULL,
  `address` TEXT,
  `parent_name` VARCHAR(255),
  `parent_phone` VARCHAR(20),
  `parent_email` VARCHAR(255),
  `class` VARCHAR(50),
  `section` VARCHAR(10),
  `admission_date` DATE DEFAULT (CURRENT_DATE),
  `status` ENUM('Active', 'Inactive', 'Graduated', 'Transferred') DEFAULT 'Active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create nursery_students table (for +12 age group)
CREATE TABLE IF NOT EXISTS `nursery_students` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `student_id` VARCHAR(50) UNIQUE NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE,
  `phone` VARCHAR(20),
  `date_of_birth` DATE,
  `gender` ENUM('Male', 'Female', 'Other') NOT NULL,
  `address` TEXT,
  `parent_name` VARCHAR(255),
  `parent_phone` VARCHAR(20),
  `parent_email` VARCHAR(255),
  `program` VARCHAR(100) DEFAULT 'Nursery +12',
  `admission_date` DATE DEFAULT CURRENT_TIMESTAMP,
  `status` ENUM('Active', 'Inactive', 'Completed') DEFAULT 'Active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create staff table
CREATE TABLE IF NOT EXISTS `staff` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `staff_id` VARCHAR(50) UNIQUE NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE NOT NULL,
  `phone` VARCHAR(20),
  `date_of_birth` DATE,
  `gender` ENUM('Male', 'Female', 'Other') NOT NULL,
  `address` TEXT,
  `designation` VARCHAR(100) NOT NULL,
  `department` VARCHAR(100),
  `salary` DECIMAL(10,2),
  `joining_date` DATE DEFAULT CURRENT_TIMESTAMP,
  `qualification` VARCHAR(255),
  `experience_years` INT DEFAULT 0,
  `profile_image` VARCHAR(255),
  `status` ENUM('Active', 'Inactive', 'Terminated') DEFAULT 'Active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create cleaners table
CREATE TABLE IF NOT EXISTS `cleaners` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `cleaner_id` VARCHAR(50) UNIQUE NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE,
  `phone` VARCHAR(20),
  `date_of_birth` DATE,
  `gender` ENUM('Male', 'Female', 'Other') NOT NULL,
  `address` TEXT,
  `shift` ENUM('Morning', 'Afternoon', 'Night', 'Full Day') DEFAULT 'Full Day',
  `salary` DECIMAL(10,2),
  `joining_date` DATE DEFAULT CURRENT_TIMESTAMP,
  `assigned_areas` TEXT,
  `status` ENUM('Active', 'Inactive', 'Terminated') DEFAULT 'Active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create buses table
CREATE TABLE IF NOT EXISTS `buses` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `bus_number` VARCHAR(50) UNIQUE NOT NULL,
  `bus_model` VARCHAR(100),
  `capacity` INT NOT NULL,
  `driver_id` INT,
  `conductor_id` INT,
  `route` VARCHAR(255),
  `image` VARCHAR(255),
  `status` ENUM('Active', 'Maintenance', 'Inactive') DEFAULT 'Active',
  `registration_number` VARCHAR(50),
  `insurance_expiry` DATE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`driver_id`) REFERENCES `transport_staff`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`conductor_id`) REFERENCES `transport_staff`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create transport_staff table
CREATE TABLE IF NOT EXISTS `transport_staff` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `staff_id` VARCHAR(50) UNIQUE NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) UNIQUE,
  `phone` VARCHAR(20),
  `date_of_birth` DATE,
  `gender` ENUM('Male', 'Female', 'Other') NOT NULL,
  `address` TEXT,
  `designation` ENUM('Driver', 'Conductor', 'Supervisor') NOT NULL,
  `license_number` VARCHAR(50),
  `license_expiry` DATE,
  `salary` DECIMAL(10,2),
  `joining_date` DATE DEFAULT CURRENT_TIMESTAMP,
  `assigned_bus` INT,
  `status` ENUM('Active', 'Inactive', 'Terminated') DEFAULT 'Active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`assigned_bus`) REFERENCES `buses`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create class_schedules table
CREATE TABLE IF NOT EXISTS `class_schedules` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `teacher_id` INT NOT NULL,
  `teacher_name` VARCHAR(255) NOT NULL,
  `class` VARCHAR(50) NOT NULL,
  `section` VARCHAR(10),
  `subject` VARCHAR(100) NOT NULL,
  `day_of_week` ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday') NOT NULL,
  `start_time` TIME NOT NULL,
  `end_time` TIME NOT NULL,
  `room_number` VARCHAR(20),
  `status` ENUM('Active', 'Inactive') DEFAULT 'Active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`teacher_id`) REFERENCES `staff`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create school_settings table
CREATE TABLE IF NOT EXISTS `school_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `school_name` VARCHAR(255) NOT NULL DEFAULT 'St School',
  `school_location` TEXT,
  `school_logo` VARCHAR(255),
  `playground_image` VARCHAR(255),
  `school_time_start` TIME DEFAULT '08:00:00',
  `school_time_end` TIME DEFAULT '15:00:00',
  `contact_number` VARCHAR(20),
  `email_address` VARCHAR(255),
  `address` TEXT,
  `website` VARCHAR(255),
  `established_year` YEAR,
  `principal_name` VARCHAR(255),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default school settings
INSERT INTO `school_settings` (`school_name`, `school_location`, `school_logo`, `playground_image`, `contact_number`, `email_address`)
VALUES ('St School', 'Your Location', '/images/school-logo.png', '/images/playground.jpg', '+91-XXXXXXXXXX', 'info@stschool.com')
ON DUPLICATE KEY UPDATE `school_name` = VALUES(`school_name`);

-- Create indexes for better performance
CREATE INDEX idx_students_class ON `students` (`class`);
CREATE INDEX idx_students_status ON `students` (`status`);
CREATE INDEX idx_staff_department ON `staff` (`department`);
CREATE INDEX idx_staff_status ON `staff` (`status`);
CREATE INDEX idx_cleaners_shift ON `cleaners` (`shift`);
CREATE INDEX idx_transport_staff_designation ON `transport_staff` (`designation`);
CREATE INDEX idx_class_schedules_teacher ON `class_schedules` (`teacher_id`);
CREATE INDEX idx_class_schedules_class ON `class_schedules` (`class`);
CREATE INDEX idx_class_schedules_day ON `class_schedules` (`day_of_week`);
