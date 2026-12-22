
# Node.js API — Automated Testing & CI/CD

A hands-on software engineering project focused on automated testing, API reliability, and continuous integration and delivery (CI/CD) using a Node.js REST API.

> **Project Status:** In progress. The base API was provided by Alura, and automated testing strategies and CI/CD practices are being implemented progressively.

## Overview

This project uses a bookstore REST API as a foundation for exploring software testing strategies, code quality, test automation, and continuous delivery practices.

The main objective is to apply practical software engineering techniques to improve application reliability, maintainability, and confidence in software releases.

## Tech Stack

- Node.js 24
- JavaScript (ES Modules)
- Express.js 5
- PostgreSQL 18
- Knex.js
- Node.js Test Runner (`node:test`)
- Supertest
- Docker & Docker Compose
- ESLint
- Git & GitHub

## Current Features

- RESTful API for managing authors, publishers, and books.
- Modular architecture with routes, controllers, and models.
- PostgreSQL database integration.
- Environment-based configuration.
- Containerized database environment.
- Automated testing infrastructure configured.

## Testing & CI/CD Roadmap

- [ ] **Unit Testing** — Testing individual components in isolation.
- [ ] **Integration Testing** — Validating interactions between application components and the database.
- [ ] **End-to-End Testing (E2E)** — Validating complete application workflows.
- [ ] **Mocks and Stubs** — Simulating external dependencies and controlling test scenarios.
- [ ] **Test Coverage** — Measuring and improving automated test coverage.
- [ ] **Continuous Integration (CI)** — Automating test execution and code quality checks.
- [ ] **Continuous Delivery (CD)** — Implementing automated delivery pipelines.
- [ ] **Feature Flags** — Managing feature availability and supporting incremental releases.

## Project Structure

```text
├── collection/
├── docker/
│   └── init/
├── src/
│   ├── commands/
│   ├── config/
│   ├── controllers/
│   ├── db/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── .node-version
├── docker-compose.yml
├── eslint.config.js
├── knexfile.js
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API welcome endpoint |
| GET | `/autores` | List authors |
| GET | `/autores/:id` | Get author by ID |
| POST | `/autores` | Create author |
| GET | `/editoras` | List publishers |
| GET | `/editoras/:id` | Get publisher by ID |
| POST | `/editoras` | Create publisher |
| GET | `/livros` | List books |
| GET | `/livros/:id` | Get book by ID |
| POST | `/livros` | Create book |
| POST | `/vendas` | Register a sale |

## Getting Started

### Prerequisites

- Node.js v24.14.0
- npm
- Docker
- Docker Compose

### Installation

Clone the repository:

```bash
git clone https://github.com/sergiocampos93/node-api-testing-ci-cd.git
cd node-api-testing-ci-cd
```

Install dependencies:

```bash
npm ci
```

Create a `.env` file based on `.env.example` and review the environment variables.

Start the database:

```bash
docker compose up
```

Start the application:

```bash
npm start
```

The API will be available at:

```text
http://localhost:3000
```

### Running Tests

```bash
npm run test:e2e
```

The automated test suite will be expanded as the project progresses.

## Learning Objectives

- Implement reliable and maintainable automated tests.
- Apply software testing best practices.
- Improve code quality and application reliability.
- Isolate dependencies through mocking techniques.
- Automate testing and software delivery workflows.
- Reduce regression risks during application development.

## Acknowledgments

This study project is based on the Alura course:

- **Course:** [Node.js: Implementing API Tests](https://cursos.alura.com.br/classpage/node-implementando-testes-api)
- **Original Author:** [Thiago R. V. Martins](https://github.com/thiagomini)
- **Original Repository:** [alura-cursos/curso-testes](https://github.com/alura-cursos/curso-testes)

The original API and commit history are preserved for attribution.

## Author

**Sérgio Campos**

This repository documents my learning journey and incremental contributions to automated testing, software quality, and CI/CD.

- [GitHub](https://github.com/sergiocampos93)
