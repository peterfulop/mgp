# Memory Game – Full Stack Assignment

## Quick Start

```bash
# install dependencies
cd backend && npm install
cd ../frontend && npm install

# start backend (also generates OpenAPI spec)
cd ../backend
npm run dev

# generate frontend API client
cd ../frontend
npm run generate:api

# start frontend
npm run dev
```

### Environment variables

Frontend requires:

VITE_API_URL=http://localhost:3000/api

Backend requires:

NODE_ENV=dev

Backend runs at:

```
http://localhost:3000
```

Frontend runs at:

```
http://localhost:5173
```

---

# Overview

This project implements a **Memory Game** with a React + TypeScript frontend and a Node.js backend API.

The backend owns the game logic and state, while the frontend renders the game and sends user actions through REST endpoints.

Players can:

- start a game with custom settings
- flip cards and find matching pairs
- track remaining time and mistakes
- restart a game
- continue a game after refreshing the page

---

# Tech Stack

## Frontend

- React
- TypeScript
- React Query
- Formik
- Vite
- CSS

## Backend

- Node.js
- Express
- TypeScript
- Zod (validation)
- zod-to-openapi (OpenAPI generation)

---

# Features

- configurable number of card pairs
- configurable countdown timer
- configurable flip-back delay
- backend-driven game logic
- frontend and backend validation
- OpenAPI documentation
- type-safe API client generation
- session restore using `localStorage`

---

# Architecture

The application follows a simple layered structure.

```
Frontend
   ↓
React Query
   ↓
REST API
   ↓
Service layer
   ↓
Game domain logic
   ↓
Repository (in-memory storage)
```

The **backend is the single source of truth** for the game state.

The frontend only renders the state returned by the API.

---

# Running the Project

## Backend

```bash
cd backend
npm run dev
```

Scripts:

```
dev                 generate OpenAPI spec and start server
build               compile TypeScript
start               run compiled server
test                run tests
generate:openapi    generate OpenAPI specification
```

The OpenAPI specification is generated from Zod schemas and written to:

```
docs/openapi.json
```

---

## Frontend

```bash
cd frontend
npm run generate:api
npm run dev
```

Scripts:

```
dev             start Vite dev server
build           build production bundle
preview         preview production build
lint            run ESLint
generate:api    generate API client from OpenAPI spec
test            run tests
```

---

# API Documentation

OpenAPI documentation is generated from backend schemas.

Swagger UI is available at:

```
http://localhost:3000/docs
```

Main endpoints:

```
POST /api/games
GET /api/games/{gameId}
POST /api/games/{gameId}/flip
POST /api/games/{gameId}/restart
```

---

# API Client Generation

The project uses an **OpenAPI-based workflow**.

Backend:

- Zod schemas define request and response models
- `zod-to-openapi` generates an OpenAPI specification

Frontend:

- **Orval** generates a typed API client from the OpenAPI spec
- generated hooks integrate with **React Query**

This keeps the frontend and backend API contract synchronized.

---

# Validation

Request payloads are validated using **Zod**.

Invalid requests return HTTP `400` responses with validation details.

Example:

```json
{
    "error": {
        "code": "VALIDATION_ERROR",
        "message": "Invalid request payload"
    }
}
```

---

# Design Decisions

**Backend-controlled game logic**

All game rules are handled on the server:

- card shuffling
- match detection
- mismatch flip-back delay
- win / lose detection

This prevents client-side manipulation of the game state.

---

**Lazy state reconciliation**

Mismatch flip-back is resolved when the game state is accessed instead of using background timers.

This keeps the logic simple and deterministic.

---

**Session restore**

The frontend stores the `gameId` in `localStorage`, allowing a game to continue after page refresh.

---

# Author

Péter Fülöp
