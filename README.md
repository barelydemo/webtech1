# 🎓 University Result Management System

Complete web-based system for managing student results with PDF upload, viewing, and Excel export capabilities.

---

## ✨ Features

- ✅ PDF Result Upload & Parsing (Admin)
- ✅ Individual Result Viewing & PDF Download
- ✅ Class Results Excel Export
- ✅ Multi-Semester Support
- ✅ Secure Authentication System
- ✅ Responsive Design
- ✅ Dashboard & Analytics

---

## 💻 Installation

### 1. Requirements
- PHP 7.4+
- MySQL 5.7+
- Composer
- XAMPP/WAMP (recommended)

### 2. Setup Steps

```bash
# 1. Extract files to web directory
#    XAMPP: C:\xampp\htdocs\result-system
#    WAMP: C:\wamp\www\result-system

# 2. Install dependencies
composer install

# 3. Create database
# Open phpMyAdmin: http://localhost/phpmyadmin
# Create database: ResultManagement
# Import: schema.sql

# 4. Create directories
mkdir uploads logs
chmod 755 uploads logs

# 5. Access system
# Student: http://localhost/result-system/login.php
# Admin: http://localhost/result-system/admin_login.php
```

---

## 🔑 Testing Credentials

### Admin
- Username: `admin`
- Password: `admin123`

### Students
- Student ID: `S2024001` | Password: `student123`
- Student ID: `S2024002` | Password: `student123`
- Student ID: `S2024003` | Password: `student123`

---

## 📁 File Structure

```
result-system/
├── config.php              # Database config
├── schema.sql              # Database schema
├── composer.json           # Dependencies
├── styles.css              # Stylesheet
├── login.php               # Student login
├── admin_login.php         # Admin login
├── dashboard.php           # Student dashboard
├── result.php              # View results
├── class_results.php       # Excel export
├── upload.php              # PDF upload
├── logout.php              # Logout
├── uploads/                # PDF storage
└── logs/                   # Error logs
```

---

## 👤 User Guide

### Students

**Login:** Enter Student ID and password
**Dashboard:** View latest results and statistics
**My Results:** Select semester, view marks, download PDF
**Class Results:** View class performance, download Excel

### Admin

**Login:** Use admin credentials
**Upload:** Select semester/class, upload PDF
**History:** Track all uploads and records processed

---

## 🔒 Security

- Password hashing (bcrypt)
- SQL injection prevention
- XSS protection
- File upload validation
- Session management
- Access control

---

## 🛠️ Technologies

**Backend:** PHP, MySQL
**Libraries:** TCPDF, PhpSpreadsheet
**Frontend:** HTML5, CSS3, JavaScript
**Tools:** Composer

---

## 📊 Database Tables

- **Users:** Student accounts
- **Results:** Result records
- **AdminUsers:** Admin accounts
- **UploadHistory:** Upload tracking
- **Subjects:** Subject information

---

## 🐛 Troubleshooting

**Can't login?**
- Verify database imported
- Check credentials
- Clear browser cache

**Upload fails?**
- Create uploads/ directory
- Set write permissions
- Check file size (<5MB)

**Excel download error?**
- Run `composer install`
- Increase PHP memory limit

**Database error?**
- Start MySQL service
- Check config.php settings
- Import schema.sql

---

## ✅ Assignment Compliance

All requirements met:
- ✅ MySQL database with Results table
- ✅ PDF upload and parsing
- ✅ Individual result viewing
- ✅ PDF download functionality
- ✅ Excel class results export
- ✅ Multi-semester support
- ✅ User authentication
- ✅ Secure implementation
- ✅ Professional UI/UX

---

**System ready for submission!** 🎉