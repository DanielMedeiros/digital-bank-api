# Digital Bank API

![CI](https://github.com/DanielMedeiros/digital-bank-api/actions/workflows/ci.yml/badge.svg)
![NestJS](https://img.shields.io/badge/NestJS-Framework-red)
![TypeScript](https://img.shields.io/badge/TypeScript-Language-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748)
![Docker](https://img.shields.io/badge/Docker-Containerization-2496ED)
![JWT](https://img.shields.io/badge/JWT-Authentication-orange)
![Swagger](https://img.shields.io/badge/Swagger-OpenAPI-green)
![License](https://img.shields.io/badge/License-MIT-brightgreen)

A production-oriented Digital Banking API built with NestJS, TypeScript, PostgreSQL, Prisma, Docker, and modern observability practices.

This project simulates the backend core of a digital bank, implementing real-world financial features such as user registration, JWT authentication, bank accounts, deposits, withdrawals, transfers, transaction tracking, bank statements, idempotency protection, health checks, and observability metrics.

The goal is to demonstrate backend engineering practices commonly used in banks, fintechs, and large-scale financial systems.

---

# Table of Contents

- Overview
- Architecture
- Tech Stack
- Project Roadmap
- Banking Features
- Business Rules
- Security
- Observability & Monitoring
- API Endpoints
- API Coverage
- Domain Model
- Database Models
- Testing Strategy
- Upcoming Features
- Project Setup
- Deployment
- Resources
- Support
- License

---

# Overview

This API was designed following modern backend engineering principles:

- Clean modular architecture
- RESTful APIs
- JWT Authentication
- PostgreSQL database
- Prisma ORM
- Dockerized environment
- Financial transaction consistency
- Idempotent operations
- Structured logging
- Global exception handling
- OpenAPI documentation
- Health checks
- Metrics & observability
- Distributed tracing

---

# Architecture

```text
src/
├── modules/
│   ├── auth/
│   ├── users/
│   ├── accounts/
│   ├── transactions/
│   ├── statements/
│   ├── health/
│   └── metrics/
│
├── common/
│   └── middleware/
│
├── telemetry/
│   ├── tracing.ts
│   ├── telemetry.module.ts
│   └── index.ts
│
├── shared/
│   ├── database/
│   ├── decorators/
│   ├── exceptions/
│   ├── guards/
│   ├── interceptors/
│   └── utils/
│
├── app.module.ts
└── main.ts

test/
├── unit/
├── integration/
├── e2e/
├── mocks/
├── fixtures/
└── helpers/
```

---

# Tech Stack

## Backend

- NestJS
- Node.js
- TypeScript

## Database

- PostgreSQL
- Prisma ORM

## Authentication

- JWT
- Passport

## Infrastructure

- Docker
- Docker Compose
- GitHub Actions

## Validation

- Class Validator
- Class Transformer

## Documentation

- Swagger
- OpenAPI

## Logging & Monitoring

- Pino Logger
- Prometheus Metrics
- Request Correlation
- OpenTelemetry Tracing
- Jaeger

## Testing

- Jest
- Supertest
- Nest Testing Module

---

# Project Roadmap

## ✅ Phase 1 — Repository Setup

- GitHub repository
- Git workflow
- README
- MIT License

## ✅ Phase 2 — NestJS Setup

- NestJS app
- TypeScript
- ESLint
- Prettier
- Environment config

## ✅ Phase 3 — Docker & PostgreSQL

- Docker Compose
- PostgreSQL container
- Prisma setup

## ✅ Phase 4 — API Foundation

- ValidationPipe
- Exception Filter
- Pino Logger
- Helmet
- CORS
- Versioning

## ✅ Phase 5 — User Registration

- User entity
- Registration endpoint
- Password hashing
- Email uniqueness

## ✅ Phase 6 — JWT Authentication

- Login
- JWT Strategy
- Guards

## ✅ Phase 7 — Bank Accounts

- Account entity
- Auto account creation
- User ↔ Account relation

## ✅ Phase 8 — Deposits & Withdrawals

- Deposit
- Withdraw
- Balance validation

## ✅ Phase 9 — Account Transfers

- Transfers
- Atomic transactions
- Rollback support

## ✅ Phase 10 — Idempotency

- Idempotency-Key
- Duplicate prevention

## ✅ Phase 10.1 — Transaction Standardization

- Transaction enum
- Unified history

## ✅ Phase 11 — Bank Statements

- Statement endpoint
- Filters by date
- Full history

## ✅ Phase 12 — Swagger

- OpenAPI
- Interactive docs
- JWT support

## ✅ Phase 13 — Unit Tests

- Service layer tests

## ✅ Phase 14 — Integration Tests

- Full module testing

## ✅ Phase 15 — E2E Tests

- Full banking flow

## ✅ Phase 16 — CI/CD

- GitHub Actions
- Lint
- Tests
- Build

## ✅ Phase 17 — Health Checks

Endpoints:

- GET /api/v1/health
- GET /api/v1/health/database

## ✅ Phase 18 — Observability & Metrics

Features:

- Request ID
- Structured logging
- Prometheus metrics
- Business metrics
- Latency metrics

## ✅ Phase 19 — Distributed Tracing

Features:

- OpenTelemetry SDK
- OTLP Exporter
- Jaeger Integration
- Auto-instrumentation (HTTP, Express, NestJS, PostgreSQL, Pino)
- Trace ID correlation in logs
- Graceful shutdown

---

# Banking Features

Implemented features:

- User Registration
- JWT Authentication
- Password Hashing
- Automatic Bank Account Creation
- Deposits
- Withdrawals
- Transfers
- Transaction History
- Bank Statements
- Idempotency Protection
- Swagger Documentation
- Health Checks
- Metrics Monitoring
- Distributed Tracing

---

# Business Rules

## Authentication

- Users authenticate using JWT
- Protected endpoints require valid token

## Accounts

- Each user owns exactly one account
- Accounts are automatically created upon registration

## Deposits

- Amount must be greater than zero

## Withdrawals

- Amount must be greater than zero
- Balance cannot become negative

## Transfers

- Destination account must exist
- Users cannot transfer to their own account
- Origin account must have sufficient balance

## Idempotency

- Same key = same response
- Duplicate transfers are prevented

---

# Security

Implemented security mechanisms:

- JWT Authentication
- Password hashing with bcrypt
- Route Guards
- ValidationPipe
- Input validation via DTOs
- Helmet security headers
- CORS
- Global exception handling
- Idempotency protection
- Request correlation via Request ID

---

# Observability & Monitoring

Implemented observability features:

- Structured JSON logs (Pino)
- Request correlation (Request ID)
- Prometheus metrics
- Business counters
- Latency tracking
- Health checks
- Distributed tracing (OpenTelemetry + Jaeger)
- Trace ID correlation in logs

Metrics examples:

```text
http_requests_total
bank_transfers_total
bank_deposits_total
bank_withdrawals_total
```

Endpoints:

```http
GET /metrics
GET /api/v1/health
GET /api/v1/health/database
```

---

# Distributed Tracing

## What is Distributed Tracing?

Distributed Tracing tracks the lifecycle of a request as it flows through your application. Each request generates a **Trace**, which is composed of multiple **Spans** representing individual operations (HTTP handler, database query, middleware, etc.).

This allows you to:

- Visualize the entire execution flow of a request
- Identify bottlenecks and slow operations
- Debug errors by seeing exactly where they occurred
- Understand the relationship between services and components

## Observability Architecture

```text
┌─────────────────────────────────────────────────────────────────┐
│                         Browser / Client                        │
└──────────────────────────────┬──────────────────────────────────┘
                               │ HTTP Request
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Digital Bank API (NestJS)                  │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────────┐  │
│  │  Pino Logger  │  │  prom-client │  │  OpenTelemetry SDK    │  │
│  │  (Logs)       │  │  (Metrics)   │  │  (Traces)            │  │
│  └──────┬───────┘  └──────┬───────┘  └───────────┬───────────┘  │
│         │                 │                      │              │
└─────────┼─────────────────┼──────────────────────┼──────────────┘
          │                 │                      │
          ▼                 ▼                      ▼
   ┌──────────┐     ┌────────────┐          ┌──────────┐
   │  stdout   │     │ Prometheus │          │  Jaeger  │
   │  (JSON)   │     │  :9090     │          │  :16686  │
   └──────────┘     └─────┬──────┘          └──────────┘
                          │
                          ▼
                   ┌────────────┐
                   │  Grafana   │
                   │  :3001     │
                   └────────────┘
```

## Components

| Component | Role | Port |
|-----------|------|------|
| **OpenTelemetry SDK** | Collects traces automatically from HTTP, Express, and PostgreSQL | — |
| **OTLP Exporter** | Sends traces from the app to Jaeger via HTTP (protobuf) | 4318 |
| **Jaeger** | Stores and visualizes traces | 16686 (UI) |
| **Pino** | Structured JSON logging with trace ID correlation | — |
| **Prometheus** | Scrapes and stores application metrics | 9090 |
| **Grafana** | Visualizes metrics from Prometheus | 3001 |

## Auto-Instrumented Operations

The OpenTelemetry SDK automatically instruments the following without any code changes:

| Layer | Instrumentation | What it captures |
|-------|----------------|------------------|
| HTTP | `@opentelemetry/instrumentation-http` | All incoming/outgoing HTTP requests |
| Express | `@opentelemetry/instrumentation-express` | Route matching, middleware execution |
| PostgreSQL | `@opentelemetry/instrumentation-pg` | SQL queries executed via Prisma |
| Pino | `@opentelemetry/instrumentation-pino` | Injects trace_id/span_id into log records |

## Getting Started

### 1. Start Infrastructure

```bash
docker compose up -d
```

This starts:

- PostgreSQL (port 5432)
- Prometheus (port 9090)
- Grafana (port 3001)
- Jaeger (port 16686)

### 2. Start the Application

```bash
npm run start:dev
```

You should see in the console:

```
🔭 OpenTelemetry tracing initialized
```

### 3. Make Some Requests

```bash
# Register a user
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John", "email": "john@example.com", "password": "123456"}'

# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "123456"}'
```

### 4. View Traces in Jaeger

Open the Jaeger UI:

```
http://localhost:16686
```

1. Select **Service**: `digital-bank-api`
2. Click **Find Traces**
3. Click on any trace to see the full span hierarchy

## Viewing a Trace

When you open a trace for `POST /api/v1/transactions/transfer`, you will see a span hierarchy similar to:

```text
POST /api/v1/transactions/transfer                  [200ms]
├── middleware - expressInit                          [0.1ms]
├── middleware - query                               [0.1ms]
├── middleware - requestIdMiddleware                  [0.1ms]
├── request handler - /api/v1/transactions/transfer  [180ms]
│   ├── pg.query: SELECT (idempotencyKey)            [2ms]
│   ├── pg.query: BEGIN                              [1ms]
│   ├── pg.query: SELECT (origin account)            [3ms]
│   ├── pg.query: SELECT (destination account)       [2ms]
│   ├── pg.query: UPDATE (debit origin)              [4ms]
│   ├── pg.query: UPDATE (credit destination)        [3ms]
│   ├── pg.query: INSERT (transaction record)        [3ms]
│   ├── pg.query: INSERT (idempotency key)           [2ms]
│   └── pg.query: COMMIT                             [1ms]
```

Each span shows:

- **Duration**: How long the operation took
- **Status**: Success or error
- **Attributes**: HTTP method, URL, status code, SQL statement, etc.

## Log ↔ Trace Correlation

Every log line emitted during a request automatically includes the `traceId`, `spanId`, and `requestId`:

```json
{
  "level": 30,
  "time": 1720000000000,
  "requestId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "traceId": "9af21d7e8b3c4f5da1b2c3d4e5f67890",
  "spanId": "ab34ef5678901234",
  "req": {
    "method": "POST",
    "url": "/api/v1/transactions/transfer"
  },
  "res": {
    "statusCode": 200
  },
  "msg": "request completed"
}
```

### Finding a Trace from a Log

1. Copy the `traceId` from any log line
2. Open Jaeger UI: `http://localhost:16686`
3. Paste the Trace ID in the top-right search bar
4. The full trace with all spans will appear

### Finding Logs from a Trace

1. Copy the `traceId` from Jaeger
2. Search your application logs for that Trace ID:
   ```bash
   grep "9af21d7e8b3c4f5d" app.log
   ```
3. All log lines from that request will be returned

## Correlating Logs, Metrics, and Traces

The three pillars of observability work together:

```text
┌─────────────────────────────────────────────────────┐
│                  Request Lifecycle                   │
│                                                     │
│  Metrics ──→ "Transfer count increased by 1"        │
│              "Request latency: 200ms"               │
│                                                     │
│  Logs    ──→ "Transfer completed"                   │
│              traceId: 9af21d7e8b...                 │
│              requestId: a1b2c3d4...                 │
│                                                     │
│  Traces  ──→ POST /transactions/transfer [200ms]    │
│              ├── pg.query SELECT [3ms]              │
│              ├── pg.query UPDATE [4ms]              │
│              └── pg.query INSERT [3ms]              │
└─────────────────────────────────────────────────────┘
```

| Pillar | Tool | Use Case |
|--------|------|----------|
| **Metrics** | Prometheus + Grafana | "How many transfers happened?" / "What's the P99 latency?" |
| **Logs** | Pino (stdout) | "What happened during this request?" / "What was the error message?" |
| **Traces** | OpenTelemetry + Jaeger | "Where did the request spend its time?" / "Which DB query was slow?" |

Workflow example:

1. **Grafana alert** → Transfer latency spiked to 2 seconds
2. **Prometheus query** → Identify the time window
3. **Jaeger search** → Find slow traces in that window
4. **Trace inspection** → See that `pg.query UPDATE` took 1.8s
5. **Log search** → Find the `traceId` in logs for full context

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `OTEL_EXPORTER_OTLP_ENDPOINT` | `http://localhost:4318/v1/traces` | Jaeger OTLP HTTP endpoint |
| `OTEL_DEBUG` | `false` | Enable OpenTelemetry diagnostic logging |
| `NODE_ENV` | `development` | Sets `deployment.environment` resource attribute |

## Troubleshooting

| Problem | Solution |
|---------|----------|
| No traces in Jaeger | Ensure Jaeger is running: `docker compose up jaeger -d` |
| Service not listed in Jaeger | Make at least one HTTP request to the API first |
| Traces missing DB spans | Verify PostgreSQL is running and the app connected successfully |
| No traceId in logs | Check that `import './telemetry/tracing'` is the **first** import in `main.ts` |
| Connection refused on 4318 | Jaeger OTLP port not exposed — check `docker-compose.yml` ports |
| Debug OTel internals | Set `OTEL_DEBUG=true` environment variable |

---

# API Endpoints

## Authentication

```http
POST /api/v1/auth/login
```

## Users

```http
POST /api/v1/users
GET /api/v1/users/me
```

## Accounts

```http
GET /api/v1/accounts/me
POST /api/v1/accounts/deposit
POST /api/v1/accounts/withdraw
```

## Transactions

```http
POST /api/v1/transactions/transfer
```

## Statements

```http
GET /api/v1/statements
GET /api/v1/statements?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
```

## Health

```http
GET /api/v1/health
GET /api/v1/health/database
```

## Metrics

```http
GET /metrics
```

---

# API Coverage

| Module            | Status |
| ----------------- | ------ |
| Users             | ✅     |
| Authentication    | ✅     |
| Accounts          | ✅     |
| Transactions      | ✅     |
| Statements        | ✅     |
| Swagger           | ✅     |
| Unit Tests        | ✅     |
| Integration Tests | ✅     |
| E2E Tests         | ✅     |
| CI/CD             | ✅     |
| Health Checks     | ✅     |
| Observability     | ✅     |
| Dist. Tracing     | ✅     |
| AWS Deployment    | 🚧     |

---

# Domain Model

```text
User
 └── Account
      ├── Transactions (Outgoing)
      └── Transactions (Incoming)

Transaction
 ├── DEPOSIT
 ├── WITHDRAW
 └── TRANSFER

IdempotencyKey
```

---

# Database Models

Entities:

- User
- Account
- Transaction
- IdempotencyKey

Relationships:

```text
User 1 ─── 1 Account
Account 1 ─── N Transactions
```

---

# Testing Strategy

Coverage includes:

## Unit Tests

- AuthService
- AccountsService
- TransactionsService
- StatementsService

## Integration Tests

- Auth flow
- Accounts flow
- Transfers
- Statements
- Health

## E2E Tests

- Register
- Login
- Deposit
- Transfer
- Statement

Testing tools:

- Jest
- Supertest
- Nest Testing Module

---

# Upcoming Features

Planned future phases:

- Grafana Dashboards
- Docker Production Setup
- AWS Deployment
- Kubernetes
- Redis Caching
- Kafka Event Streaming
- Clean Architecture Refactor
- Event-Driven Architecture
- Double-entry Ledger System

---

# Project Setup

Install dependencies:

```bash
npm install
```

Environment variables:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/digital_bank"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="1d"
```

---

# Compile and Run

## Development

```bash
npm run start:dev
```

## Production

```bash
npm run build
npm run start:prod
```

---

# Run Tests

## Unit

```bash
npm run test
```

## Integration

```bash
npm run test:integration
```

## E2E

```bash
npm run test:e2e
```

## Coverage

```bash
npm run test:cov
```

---

# Deployment

Planned target platforms:

- Railway
- Render
- AWS ECS
- Docker
- Kubernetes

---

# Resources

Recommended references:

- NestJS Docs
- Prisma Docs
- OWASP API Security
- OpenAPI Specification
- Clean Architecture
- Domain-Driven Design
- Designing Data-Intensive Applications

---

# Support

If you find a bug or have suggestions:

1. Open an issue
2. Describe the problem
3. Include reproduction steps
4. Attach logs if necessary

---

# License

This project is licensed under the MIT License.

Built with ❤️ using NestJS, PostgreSQL, Prisma, TypeScript, and modern backend engineering practices.
