# LMS Admin Portal

A full-stack Learning Management System (LMS) Admin Portal built using the MERN stack.

The application provides secure authentication, role-based access control, admin user management, password recovery, and a responsive dashboard interface.

---

## 🚀 Tech Stack

### Frontend

- React.js
- Vite
- React Router DOM
- Redux Toolkit
- Axios
- Tailwind CSS
- Lucide React
- SweetAlert2
- React Modal

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- express-validator
- express-rate-limit
- cookie-parser
- Nodemailer / SMTP mail service

---

# 📁 Project Structure

```
LMS/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── dashboard/
│   │   │       ├── Header.jsx
│   │   │       ├── Sidebar.jsx
│   │   │       ├── StatCard.jsx
│   │   │       ├── QuickActions.jsx
│   │   │       └── RecentUsers.jsx
│   │   │
│   │   ├── constants/
│   │   │   └── users.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── UserManagement.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── ResetPassword.jsx
│   │   │   └── CreateAdminModal.jsx
│   │   │
│   │   ├── redux/
│   │   │   ├── slices/
│   │   │   │   └── authSlices.js
│   │   │   └── store.js
│   │   │
│   │   ├── services/
│   │   │   └── axios.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env
│   └── package.json
│
└── server/
    ├── config/
    │   ├── db.js
    │   └── mail.js
    │
    ├── controllers/
    │   ├── authController.js
    │   └── userController.js
    │
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── rateMiddleware.js
    │
    ├── models/
    │   └── User.js
    │
    ├── routes/
    │   ├── authRoutes.js
    │   └── userRoutes.js
    │
    ├── templates/
    │   ├── welcomeMail.js
    │   └── resetPasswordMail.js
    │
    ├── app.js
    ├── index.js
    ├── .env
    └── package.json
```

---


### 🔥 Current flow summary

```
                    ┌─────────────────┐
                    │     LOGIN       │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ JWT + Redux     │
                    └────────┬────────┘
                             │
                 ┌───────────┴───────────┐
                 ▼                       ▼
           SUPER ADMIN                 ADMIN
                 │                       │
                 ▼                       ▼
         User Management          User Management
                 │                       │
        ┌────────┼────────┐              │
        ▼        ▼        ▼              ▼
      Create    Edit    Delete          View
      Admin
        │
        ▼
   Welcome Email

LOGIN
  │
  └── Forgot Password
          │
          ▼
       Email
          │
          ▼
     Reset Token
          │
          ▼
    Reset Password
          │
          ▼
       Login

```

---

# 🔑 Test Credentials

Use the following credentials to test the LMS Admin Portal.

## Super Admin

```
Email: superadmin@test.com
Password: password
```

## Admin
```
Email: admin@test.com
Password: Admin@123
```
---


##  ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/arunjo96/LMS-Management.git
```

---