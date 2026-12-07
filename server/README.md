# EduBroTech Backend API

Scalable, secure, and production-grade NestJS backend built with TypeScript, TypeORM (MongoDB), Redis Caching, Role-Based Access Control (ACL), security protections, and containerization.

---

## 🏗️ Architecture & Features

- **Framework:** NestJS with TypeScript (ES Modules & NodeNext).
- **Database:** MongoDB orchestrated via **TypeORM** (`MongoRepository` pattern).
- **Caching:** Distributed Redis caching with **`cache-manager`** and **`@keyv/redis`** for sub-millisecond response times and cache invalidation patterns.
- **ACL (Access Control List):**
  - Roles: `admin`, `instructor`, `student`.
  - Custom decorators: `@Roles(...)`, `@RequirePermissions(...)`, `@Public()`, and `@CurrentUser()`.
  - Automated role verification guard (`RolesGuard`) & Passport JWT strategy (`JwtAuthGuard`).
- **Security Engineering:**
  - **Helmet:** Protects against well-known web vulnerabilities via HTTP response headers.
  - **Throttler:** Rate limiting to protect against brute-force and DDoS attacks.
  - **Input Sanitization & Validation:** `ValidationPipe` with whitelist and forbidden non-whitelisted payload checks.
  - **Password Security:** `bcrypt` with configurable salt rounds.
  - **Centralized Exception Handling:** `AllExceptionsFilter` providing uniform error payloads.
- **Testing:**
  - **Unit & Feature Testing:** Vitest & Supertest (`npm test`).
  - **Security Testing:** Dedicated security assertion test suite (`npm run test:security`).
  - **Load Testing:** Stress and throughput benchmarking with Autocannon (`npm run test:load`).
  - **End-to-End Testing:** Vitest E2E test suite (`npm run test:e2e`).
- **Containerization:** Dedicated Dockerfile and Docker Compose orchestration located in `../docker`.

---

## 🚀 Getting Started

### 1. Environment Configuration

Copy the example environment file:
```bash
cp .env.example .env
```

Review and adjust variables in `.env`:
- `PORT`: Server port (default: `3000`)
- `MONGODB_URI`: MongoDB connection string
- `REDIS_HOST` & `REDIS_PORT`: Redis host & port
- `JWT_SECRET`: Secret key for JWT signing
- `THROTTLE_TTL` & `THROTTLE_LIMIT`: Rate limiting parameters

### 2. Development Server

```bash
# Install dependencies
npm install

# Start development server with live reload
npm run start:dev

# Build for production
npm run build

# Start production server
npm run start:prod
```

API is served at: `http://localhost:3000/api/v1`

---

## 🧪 Testing

```bash
# Run all unit and feature tests
npm test

# Run dedicated security test suite
npm run test:security

# Run end-to-end tests
npm run test:e2e

# Run load test (ensure server is running)
npm run test:load
```

---

## 🐳 Docker Deployment

The Docker setup is located in `../docker`:

```bash
cd ../docker

# Build and start all services (Client, Server, MongoDB, Redis)
docker compose up -d --build

# View logs
docker compose logs -f server

# Stop services
docker compose down
```

### Services Orchestrated:
- **`client`**: Next.js frontend (Port `3005:3000`)
- **`server`**: NestJS backend (Port `3000:3000`)
- **`mongodb`**: MongoDB 7.0 database (Port `27017:27017`)
- **`redis`**: Redis 7.0 cache store (Port `6379:6379`)
