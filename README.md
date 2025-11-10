# Homecare Frontend - React Authentication

This is the React frontend for the Homecare System with complete authentication implementation.

## Features

✅ User Registration with email verification
✅ Two-factor login (credentials + OTP)
✅ OTP verification modal
✅ Password reset with OTP
✅ Logout functionality
✅ JWT token management with auto-refresh
✅ Material-UI components
✅ Form validation

## Tech Stack

- React 18.2
- React Router 6.20
- Material-UI 5.14
- Axios for API calls
- Local Storage for token management

## Available Scripts

### `npm start`
Runs the app in development mode on [http://localhost:3000](http://localhost:3000)

### `npm build`
Builds the app for production

## Project Structure

```
FE-React/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── auth/
│   │       └── OTPModal.jsx        - 6-digit OTP verification modal
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx       - Login with OTP
│   │   │   ├── RegisterPage.jsx    - User registration
│   │   │   ├── ForgotPasswordPage.jsx - Request password reset
│   │   │   └── ResetPasswordPage.jsx  - Reset password with OTP
│   │   └── DashboardPage.jsx       - Protected dashboard
│   ├── services/
│   │   └── api/
│   │       └── authService.js      - All authentication API calls
│   ├── App.js                      - Main app with routes
│   └── index.js                    - App entry point
└── package.json
```

## Authentication Flow

### 1. Registration
User fills form → POST /users/register → Email sent → Click link → Email verified → Can login

### 2. Login (Two-Factor)
Enter credentials → POST /users/login → OTP sent → Enter OTP → POST /users/verify-otp → Dashboard

### 3. Password Reset
Forgot password → Enter email → POST /users/forgot-password → Click email link → Enter new password → OTP sent → Verify OTP → Logged in

### 4. Logout
Click logout → POST /users/logout → Clear tokens → Redirect to login

## API Endpoints (Backend)

All requests go to `http://localhost:8000`:

- `POST /users/register` - Register new user
- `GET /users/verify-email?token=xxx` - Verify email
- `POST /users/login` - Login step 1 (send OTP)
- `POST /users/verify-otp` - Login step 2 (verify OTP)
- `POST /users/resend-otp` - Resend OTP
- `POST /users/forgot-password` - Request password reset
- `POST /users/reset-password/{email}` - Reset password
- `POST /users/verify-reset-password-otp` - Verify reset OTP
- `POST /users/logout` - Logout user
- `POST /users/refresh-token` - Refresh access token

## Getting Started

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

2. Start development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:8000
PORT=3000
```

## Notes

- Backend must be running on port 8000
- MongoDB must be accessible
- Email service must be configured in backend for OTP delivery