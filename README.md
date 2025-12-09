# TechHelpDesk — Backend API

**Project:** TechHelpDesk — Technical Support Ticket Management System
**Stack:** Node.js, NestJS, TypeORM, PostgreSQL (Supabase)

---

## 1. Project Overview

TechHelpDesk is a REST API designed to manage technical support tickets. It provides a structured workflow for ticket creation, assignment, and resolution, replacing manual tracking methods.

### Key Features
- **Authentication**: JWT-based auth with secure password hashing (Bcrypt).
- **RBAC (Role-Based Access Control)**:
  - `ADMIN`: Full system control.
  - `TECHNICIAN`: Ticket management.
  - `CLIENT`: Ticket creation and history.
- **Database**: PostgreSQL hosted on **Supabase**.
- **Security**: Custom Guards and Decorators.

---

## 2. Installation & Setup

### Prerequisites
- Node.js v18+
- npm
- **Supabase Account**: You will need a Supabase project for the PostgreSQL database.

### Setup Steps

1. **Clone the repository:**
   ```bash
   git clone <repo_url>
   cd prueba-desempeno-nest-js_tech-help-desk
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory. You can copy the template:
   ```bash
   cp .env.example .env
   ```

   **Important:** Update the `DB_URL` with your **Supabase Connection String**.
   ```env
   # .env example

   # Server
   PORT=3000

   # Database (Supabase)
   # Format: postgresql://[user]:[password]@[host]:[port]/[database]
   DB_URL=postgresql://postgres.xxxxx:[YOUR_PASSWORD]@aws-0-us-west-1.pooler.supabase.com:5432/postgres

   # JWT
   JWT_SECRET=super_secret_key_change_me
   JWT_EXPIRATION=1d
   ```

4. **Run the Project:**
   ```bash
   # Development
   npm run start:dev
   ```

---

## 3. Code Walkthrough & Review Guide

Here is a guide to help you review the core architectural components implemented in this phase.

### Authentication & Roles (`/src/auth`, `/src/users`)

The system uses standard **JWT strategy** for authentication.

- **Entity**: `User` (`src/users/entities/user.entity.ts`)
  - Stores user data including `role` (enum: `admin`, `technician`, `client`).
  - Passwords are **never returned** in queries ( `select: false` in Column definition).

- **Auth Service**: (`src/auth/auth.service.ts`)
  - `validateUser()`: Checks email and verifies password hash.
  - `login()`: Generates the JWT access token.

### Custom Decorators & Guards (`/src/common`)

We use custom decorators to simplify role management and keep controllers clean.

- **`@Roles(...)`** (`src/common/decorators/roles.decorator.ts`)
  - Usage: `@Roles(Role.ADMIN)`
  - Attaches role metadata to the route handler.

- **`RolesGuard`** (`src/common/guards/roles.guard.ts`)
  - Intercepts the request.
  - Checks if the user (parsed from JWT) has the required role.

- **`@CurrentUser()`** (`src/common/decorators/current-user.decorator.ts`)
  - Usage: `getProfile(@CurrentUser() user: User)`
  - Extracts the `user` object directly from the request, so you don't have to use `req.user`.

### Global Interceptors & Filters

- **`TransformInterceptor`** (`src/common/interceptors/transform.interceptor.ts`)
  - Wraps ALL successful responses in a standard structure:
    ```json
    {
      "success": true,
      "data": { ... },
      "message": "Request successful"
    }
    ```

- **`AllExceptionsFilter`** (`src/common/filters/all-exceptions.filter.ts`)
  - Catches errors and ensures a consistent error response format.

---

## 4. API Documentation (Swagger)

The API is fully documented using Swagger.

1. Start the server (`npm run start:dev`).
2. Visit: **http://localhost:3000/api/docs**

### Examples to Try

- **POST /auth/login**: Get your Bearer Token.
- **POST /users**: Register a new user.
- **GET /users/profile**: (Requires Token) See your own profile.
- **GET /users**: (Requires Admin Role) See all users.

---

## 5. Testing

Run unit tests with Jest:
```bash
npm run test
```