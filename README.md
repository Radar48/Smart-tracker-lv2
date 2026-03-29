# smart-tracker

Authentication & Authorization
📌 Overview
This project implements secure user authentication and role-based authorization in the backend using bcrypt and JWT (JSON Web Tokens). The system ensures that only authenticated users can access protected routes, and access is restricted based on user roles (user, company, admin).

🎯 Objectives
- Implement user authentication using bcrypt and JWT ✅
- Store tokens securely (HTTP-only cookies/local storage) ✅
- Protect routes and restrict access based on user roles ✅
- Hash passwords before saving them in the database ✅
All objectives of Task 2 have been successfully met.

🛠️ Features
- Signup & Login endpoints with password hashing (bcrypt).
- JWT-based authentication for session management.
- Role-based access control:
- Users → manage job applications.
- Companies → post and manage jobs.
- Admins → manage users and system data.
- Secure token storage in localStorage (frontend) and attached via Authorization: Bearer <token> headers.
- Middleware protection for sensitive routes.

Authentication Flow
- Signup
- User registers with name, email, password.
- Password is hashed using bcrypt before saving.
- Login
- User provides email + password.
- Backend verifies credentials and issues a JWT.
- Token + user object stored in localStorage.
- Protected Routes
- Frontend attaches token in Authorization: Bearer <token> header.
- Backend middleware verifies token and role before granting access.

 Role-Based Access
- User → Create, update, delete job applications.
- Company → Post jobs, view applicants.
- Admin → Manage users, jobs, and applications.
Middleware ensures only authorized roles can access specific endpoints.

 API Endpoints (Task 2)
Auth
- POST /api/auth/signup → Register new user.
- POST /api/auth/login → Authenticate user, return JWT.
User Profile
- PUT /api/users/profile → Update user profile (requires valid JWT).
Applications
- GET /api/applications → Fetch applications (protected).
- POST /api/applications → Add application (user role).
- PUT /api/applications/:id → Update application status.
- DELETE /api/applications/:id → Delete application.
Jobs
- GET /api/jobs → Fetch jobs.
- POST /api/jobs → Add job (company role).

 Task 2 Objectives Met
- ✔ Authentication implemented with bcrypt + JWT.
- ✔ Tokens stored securely in localStorage.
- ✔ Protected routes enforced via middleware.
- ✔ Role-based restrictions applied.
- ✔ Passwords hashed before saving.


### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
