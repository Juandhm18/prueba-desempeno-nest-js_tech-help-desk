# Tech Help Desk API

## Github Link
https://github.com/Juandhm18/prueba-desempeno-nest-js_tech-help-desk

## Description

A RESTful API built with NestJS for managing technical support tickets. It features Role-Based Access Control (RBAC), JWT Authentication, and connects to a PostgreSQL database (Supabase). This project is fully documented with Swagger and includes unit tests for core services.

## User Structure & Roles

The system uses RBAC with three distinct roles:

1.  **ADMIN** (`role: 'ADMIN'`):
    *   Full access to everything.
    *   Can create/edit/delete Technicians, Clients, and Categories.
    *   Can assign tickets to technicians.
2.  **TECHNICIAN** (`role: 'TECHNICIAN'`):
    *   Can view tickets assigned to them.
    *   Can update ticket status (`OPEN` -> `IN_PROGRESS` -> `RESOLVED`).
    *   **Restriction**: Cannot have more than 5 tickets `IN_PROGRESS` at once.
3.  **CLIENT** (`role: 'CLIENT'`):
    *   Can create new tickets.
    *   Can view their own ticket history.

## Key Endpoints

Here are some examples of how to consume the API. Full documentation is available in Swagger.

### 1. Authentication
*   **Register (Client)**: `POST /auth/register`
    ```json
    { "name": "Juan", "email": "juan@test.com", "password": "123", "role": "CLIENT" }
    ```
*   **Login**: `POST /auth/login`
    ```json
    { "email": "juan@test.com", "password": "123" }
    ```
    *Returns*: `{ "access_token": "..." }`

### 2. Tickets
*   **Create Ticket (Client)**: `POST /tickets`
    ```json
    { "title": "PC Slow", "priority": 10, "categoryId": 1 }
    ```
*   **Update Status (Technician)**: `PATCH /tickets/:id/status`
    ```json
    { "status": "IN_PROGRESS" }
    ```
*   **Assign Ticket (Admin)**: `PATCH /tickets/:id/assign`
    ```json
    { "technicianId": 2 }
    ```

## Installation & Running

```bash
$ npm install

# Development
$ npm run start:dev

# Run Tests
$ npm run test
```

## Seeding Data

To populate the database with initial data (Admin user, Categories, etc.):

```bash
$ npm run seed
```

This will create:
*   **Admin**: `admin@techhelp.com` / `adminPassword123`
*   **Categories**: Hardware, Software, Network, Peripherals.

## Swagger Documentation

API documentation is available at `/api/docs`.
**Note**: To use protected endpoints in Swagger:
1.  Login to get the token.
2.  Click **Authorize** (Lock icon).
3.  Paste the token in the `access-token` field.

## Created by Juan Diego Hernandez Martinez
## Ubuntu