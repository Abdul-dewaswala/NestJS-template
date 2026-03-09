# NestJS Template

A production-ready NestJS boilerplate with Sequelize ORM, JWT authentication, API versioning, i18n, Swagger docs, and Docker support.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | NestJS 11 |
| ORM | Sequelize + sequelize-typescript |
| Database | MySQL 8 |
| Auth | JWT (@nestjs/jwt) |
| Validation | Joi |
| Docs | Swagger (@nestjs/swagger) |
| i18n | i18next |
| Logging | Winston (nest-winston) |
| Email | Nodemailer |
| Containerization | Docker + Docker Compose |

## Project Structure

```
src/
+-- common/
|   +-- filters/          # Global HTTP exception filter
|   +-- guards/           # JWT auth guard
|   +-- i18n/             # i18next translation service
|   +-- logger/           # Winston logger service
|   +-- middleware/        # Request logger middleware
|   +-- pipes/            # Joi validation pipe
|   +-- services/         # Mail service (Nodemailer)
+-- config/
|   +-- database.config.ts
|   +-- mail.config.ts
+-- database/
|   +-- config/config.js  # Sequelize CLI config
|   +-- migrations/       # Database migrations
|   +-- seeders/          # Demo data seeders
+-- models/
|   +-- user.model.ts
|   +-- user-detail.model.ts
+-- modules/
|   +-- onboarding/       # Feature module (flat dot-notation)
|       +-- onboarding.controller.ts
|       +-- onboarding.service.ts
|       +-- onboarding.dto.ts
|       +-- onboarding.interface.ts
|       +-- onboarding.module.ts
|       +-- onboarding.validation.ts
+-- app.module.ts         # Root module
+-- main.ts               # Bootstrap + Swagger + versioning
```

## Getting Started

### Prerequisites

- Node.js >= 25
- MySQL 8
- npm

### Local Setup

```bash
# Install dependencies
npm install

# Configure environment variables
# Edit .env with your database and mail credentials

# Create the database
mysql -u root -e "CREATE DATABASE nestjs_app;"

# Run migrations
npm run migration:run

# Seed demo data (optional)
npm run seed:run

# Start in dev mode
npm run start:dev
```

### Docker Setup

```bash
# Start app + MySQL
docker-compose up -d

# Run migrations inside the container
docker exec nestjs_app npx sequelize-cli db:migrate

# Stop
docker-compose down
```

## API Versioning

Routes use URI-based versioning with the global prefix api:

```
/api/v1/onboarding/register
/api/v1/onboarding/login
```

The default version is v1. To add a v2 endpoint, use the @Version('2') decorator:

```typescript
@Version('2')
@Post('register')
async registerV2(@Body() dto: RegisterV2Dto) { ... }
```

## API Endpoints

### Onboarding (/api/v1/onboarding)

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /register | No | Register a new user |
| POST | /login | No | Login and receive JWT |
| POST | /forgot-password | No | Request password reset email |
| POST | /reset-password | No | Reset password with token |
| GET | /verify?token= | No | Verify email address |
| PUT | /profile | JWT | Update user profile |
| POST | /logout | JWT | Logout user |

Swagger docs: http://localhost:3000/api/docs

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| APP_PORT | 3000 | Server port |
| APP_ENV | development | Environment |
| DB_HOST | localhost | Database host (mysql in Docker) |
| DB_PORT | 3306 | Database port |
| DB_USERNAME | root | Database user |
| DB_PASSWORD | (empty) | Database password |
| DB_NAME | nestjs_app | Database name |
| JWT_SECRET | - | JWT signing secret (change this) |
| JWT_EXPIRES_IN | 1h | JWT expiration |
| MAIL_HOST | smtp.gmail.com | SMTP host |
| MAIL_PORT | 587 | SMTP port |
| MAIL_USER | - | SMTP username |
| MAIL_PASSWORD | - | SMTP password |
| MAIL_FROM | - | Sender email |
| APP_URL | http://localhost:3000 | App URL for email links |

## Available Scripts

| Script | Description |
|--------|-------------|
| npm run start:dev | Start with hot-reload |
| npm run start:prod | Start production build |
| npm run build | Compile TypeScript |
| npm run migration:run | Run pending migrations |
| npm run migration:undo | Revert last migration |
| npm run seed:run | Run all seeders |
| npm run seed:undo | Revert all seeders |
| npm run lint | Lint and fix |
| npm test | Run unit tests |

## Adding a New Module

Create files using the flat dot-notation pattern:

```
src/modules/<name>/
+-- <name>.controller.ts
+-- <name>.service.ts
+-- <name>.dto.ts
+-- <name>.validation.ts
+-- <name>.interface.ts
+-- <name>.module.ts
```

Then register the module in src/app.module.ts under imports.