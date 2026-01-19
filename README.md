# NestJS Homework — Base Architecture

## Goal
This project is a basic NestJS application created as a starting point for a scalable backend system.
The main goal is to initialize a NestJS project correctly, define a modular structure, configure environment variables,
and document the architectural decisions.

---

## Tech Stack
- Node.js (LTS)
- NestJS
- TypeScript
- @nestjs/config

---

## Project Structure
src/
main.ts # Application bootstrap
app.module.ts # Root module
app.controller.ts # Root controller
users/
users.module.ts # Users feature module
users.controller.ts # HTTP layer for users
users.service.ts # Business logic

---
## Architecture Overview

### 1. Modular Structure
The application follows NestJS modular architecture principles.

- `AppModule` is the root module that aggregates all feature modules.
- `UsersModule` is an example of a feature module responsible for user-related functionality.

This approach allows the application to scale naturally by adding new feature modules
(e.g. AuthModule, OrdersModule) without affecting existing ones.

---

### 2. Separation of Concerns
Each feature module follows a clear responsibility split:

- **Controller** — handles HTTP requests and responses.
- **Service** — contains business logic and data handling.

This separation improves readability, testability, and long-term maintainability.

---

### 3. Environment Configuration
Environment configuration is handled using `@nestjs/config` and `.env` files.

- `.env.local` — local development environment
- `.env.dev` — development environment

The `ConfigModule` is registered globally (`isGlobal: true`) to avoid repeated imports
and provide access to environment variables throughout the application.

At this stage, configuration is intentionally kept simple (flat structure with PORT, NODE_ENV, APP_NAME)
to reduce complexity while keeping the setup production-ready.

---

### 4. Scalability Considerations
Although the current configuration is minimal, the architecture allows future improvements:
- structured configuration namespaces,
- validation of environment variables,
- database integration,
- authentication and authorization modules.

This ensures a smooth transition from a simple setup to a production-grade application.

---

## Running the Application
- npm run start:local
- npm run start:dev

### Install dependencies
- npm install