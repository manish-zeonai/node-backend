# Node.js Backend

A sample Node.js backend project demonstrating a clean, scalable project structure using Express.

## Project Structure

```
├── .github/workflows/   # GitHub Actions CI pipeline
│   └── ci.yml
├── src/
│   ├── config/          # Environment and app configuration
│   │   └── env.js
│   ├── controllers/     # Route handler logic
│   │   └── user.controller.js
│   ├── routes/          # Express route definitions
│   │   ├── index.js
│   │   └── user.routes.js
│   ├── utils/           # Shared utility functions
│   │   ├── password.js
│   │   └── presign.js
│   ├── app.js           # Express app setup and middleware
│   └── server.js        # Server entry point
├── tests/               # Test suites (Jest + Supertest)
│   ├── app.test.js
│   └── users.test.js
├── Dockerfile           # Production Docker image
├── .dockerignore
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start in development mode (with watch)
npm run dev

# Start in production mode
node src/server.js
```

## Running Tests

```bash
npm test
```

## Docker

```bash
docker build -t node-backend .
docker run -p 8000:8000 node-backend
```

## API Endpoints

| Method | Path          | Description              |
|--------|---------------|--------------------------|
| GET    | `/`           | Health check message     |
| GET    | `/task`       | Sample task data         |
| GET    | `/metrics`    | Prometheus metrics       |
| GET    | `/api/users`  | List all users           |

## CI/CD

GitHub Actions runs on every push and PR to `main`:
- **Test job** — runs the test suite across Node.js 18, 20, and 22
- **Docker job** — validates the Docker image builds successfully

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **Metrics:** prom-client (Prometheus)
- **Logging:** Winston + winston-loki
- **Auth utilities:** bcrypt, jsonwebtoken
- **Testing:** Jest, Supertest
- **CI:** GitHub Actions
- **Container:** Docker
