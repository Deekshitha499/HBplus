# HBPlus – Secure Google Authentication Application

## Overview

HBPlus is a cross-platform authentication application developed using React Native and React Native for Web. It allows users to securely sign in using Google OAuth 2.0 and restricts access exclusively to users with an authorized organizational email domain.

The application provides a secure login page and a protected dashboard with a responsive user interface.

## Features

- Google OAuth 2.0 authentication
- Official email domain validation (`@hbplus.fit`)
- Restricted access for unauthorized email domains
- Protected dashboard
- Secure logout functionality
- Loading indicators during authentication
- Error handling for authentication failures
- Responsive UI for web and mobile platforms
- Firebase Authentication integration

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Frontend development |
| React Native Web | Web platform support |
| Expo | Cross-platform development |
| Google OAuth 2.0 | User authentication |
| Firebase Authentication | Authentication and session management |
| JavaScript | Application development |

## Application Pages

### 1. Login Page
- Provides Google Sign-In.
- Validates the user's email domain.
- Displays an error for unauthorized accounts.

### 2. Dashboard Page
- Accessible only to authenticated and authorized users.
- Displays the logged-in user's information.
- Provides logout functionality.

## Authentication Flow

1. User clicks **Login with Google**.
2. Google authentication is initiated.
3. Firebase authenticates the user.
4. The application verifies the user's email and domain.
5. If the email ends with `@hbplus.fit`, access is granted.
6. Otherwise, access is denied and the user is signed out.

**Example:**

| Email | Access |
|---|---|
| employee@hbplus.fit | Allowed |
| employee@gmail.com | Denied |
| employee@yahoo.com | Denied |

## Project Structure

```text
HBPlus/
├── src/
│   ├── components/
│   │   └── LoadingScreen.js
│   ├── config/
│   │   └── firebase.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   └── DashboardScreen.js
│   └── utils/
│       └── domainValidation.js
├── App.js
├── app.json
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Google Cloud account
- Firebase project

### 1. Clone the repository

```bash
git clone https://github.com/Deekshitha499/HBplus.git
```

### 2. Navigate to the project

```bash
cd HBplus
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Firebase

Create a Firebase project and enable Google Authentication.

Configure your Firebase web application credentials in:

```text
src/config/firebase.js
```

### 5. Configure Google OAuth

Create a Google OAuth 2.0 Web Client ID and configure it in the Google authentication setup in `LoginScreen.js`.

Add your development and production domains to the appropriate authorized domain and origin settings.

### 6. Run the web application

```bash
npx expo start --web
```

Open:

```text
http://localhost:8081
```

### 7. Run on mobile

Start Expo:

```bash
npx expo start
```

Use an Android or iOS emulator, or scan the QR code using Expo Go where supported.

## Security

- Google OAuth 2.0 authentication.
- Email domain verification.
- Protected dashboard access.
- Unauthorized users are denied access.
- Firebase Authentication manages user sessions.

## Future Enhancements

- Role-based access control (Admin/User).
- Enhanced user profile management.
- Improved authentication monitoring.
- Additional security and session management features.

## Author

**Deekshitha Gorugantala**


## Repository

GitHub: https://github.com/Deekshitha499/HBplus
