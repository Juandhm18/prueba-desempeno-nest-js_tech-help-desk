# Tech Help Desk API

## Description

A RESTful API built with NestJS for managing technical support tickets. It features Role-Based Access Control (RBAC), JWT Authentication, and connects to a PostgreSQL database (Supabase).

## Features

- **Authentication**:
  - `POST /auth/login`: Login for all users.
  - `POST /auth/register`: Register new users.
  - **JWT Strategy**: Secure token-based access.

- **Users Management**:
  - CRUD operations for Users (Admin only).
  - `GET /users/profile`: View own profile.

- **Entities**:
  - **Tickets**: Create, Assign, Update Status, View History.
  - **Categories**: Taxonomies for tickets (Admin managed).
  - **Clients**: Manage support clients.
  - **Technicians**: Manage support staff.

- **Business Logic**:
  - **Ticket Creation**: Validates Client and Category existence.
  - **Status Workflow**: Enforces strict transitions (Open -> In Progress -> Resolved -> Closed).
  - **Workload Management**: Technicians cannot have more than 5 tickets `IN_PROGRESS`.

## Installation

```bash
$ npm install
```

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Seeding Data

To populate the database with initial data (Admin user, default categories, sample clients/technicians):

```bash
$ npm run seed
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
DB_URL="postgresql://postgres.[YOUR-USER]:[YOUR-PASSWORD]@aws-0-us-west-1.pooler.supabase.com:5432/postgres"
JWT_SECRET="your_secret_key"
JWT_EXPIRATION="1d"
API_TITLE="Tech Help Desk API"
API_DESCRIPTION="API for managing technical support tickets"
API_VERSION="1.0"
```

> **Note**: Append `?sslmode=require` or ensure configurations handle SSL for Supabase if needed (Handled in `app.module.ts`).

## Swagger Documentation

API documentation is available at `/api/docs` when the server is running.

## Code Overview

- **`src/main.ts`**: Entry point. Configures Swagger, ValidationPipe, and Global Filters.
- **`src/common/`**: Contains Guards (`RolesGuard`), Decorators (`@Roles`, `@CurrentUser`), Interceptors (`TransformInterceptor`), and Filters (`AllExceptionsFilter`).
- **`src/auth/`**: Handles Login and Registration.
- **`src/users/`**, **`src/tickets/`**, etc.: Feature modules with Controllers, Services, Entities, and DTOs.

## Current Status

- **Entities & Relations**: Implemented.
- **CRUD**: Fully implemented for Users, Clients, Technicians, Categories.
- **Tickets Logic**: Implemented with custom validations.
- **Pending**: Seeders and Unit Tests are next steps.