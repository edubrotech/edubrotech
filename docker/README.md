# Docker Infrastructure for EduBroTech Platform

This directory contains containerization manifests for both the EduBroTech AI Educator client and NestJS server backend, along with dependent data services (MongoDB & Redis).

## Architecture

- **Client Multi-Stage Build (`Dockerfile.client` / `Dockerfile`):**
  - **Base:** Lightweight `node:20-alpine` with libc6 compatibility.
  - **Deps:** Clean dependency installation using `npm ci`.
  - **Builder:** Builds Next.js in production standalone mode (`output: 'standalone'`).
  - **Runner:** Unprivileged `nextjs` user serving standalone artifacts.

- **Server Multi-Stage Build (`Dockerfile.server`):**
  - **Base/Builder:** `node:22-alpine` compiling NestJS TypeScript into optimized JavaScript (`dist/`).
  - **Runner:** Minimal `node:22-alpine` with unprivileged `appuser` running production runtime dependencies.

- **Data Services:**
  - **MongoDB:** `mongo:7.0` persistent volume for user and course records.
  - **Redis:** `redis:7-alpine` cache layer for rate limiting and fast access.

## Running with Docker Compose

To build and run all services (client, server, mongodb, redis):

```bash
# From within the docker/ directory:
docker compose up --build -d

# Or to run only the server backend and its dependencies:
docker compose up --build -d server

# Check container status:
docker compose ps

# View live server logs:
docker compose logs -f server
```

Default access endpoints:
- **Frontend Client:** `http://localhost:3005` (configurable via `PORT_HOST`)
- **Backend API:** `http://localhost:3001/api/v1` (configurable via `SERVER_PORT`)
- **MongoDB:** `localhost:27018` (configurable via `MONGO_PORT`)
- **Redis:** `localhost:6381` (configurable via `REDIS_HOST_PORT`)

## Manual Docker Build for Server

To build and run the server Docker image directly:

```bash
# Build image from project root:
docker build -f docker/Dockerfile.server -t edubrotech-server:latest ./server

# Run container:
docker run -p 3001:3000 --name edubrotech-server edubrotech-server:latest
```
