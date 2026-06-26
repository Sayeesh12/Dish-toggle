# Dish Management Dashboard

A full-stack dish management application built using **React**, **Node.js**, **Express**, **TypeScript**, **PostgreSQL**, and **Socket.IO**.

The application allows users to view available dishes, toggle their publish status, and see updates reflected across all connected clients in real time.

---

## Features

* Display all available dishes
* Toggle publish/unpublish status
* Real-time synchronization using Socket.IO
* RESTful API design
* PostgreSQL data persistence
* Clean separation of frontend and backend responsibilities
* Type-safe implementation using TypeScript

---

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Axios
* Socket.IO Client

### Backend

* Node.js
* Express
* TypeScript
* PostgreSQL (`pg`)
* Socket.IO

---

# Project Structure

```
Dish/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── socket/
│   │   ├── types/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   └── sql/
│
└── frontend/
    └── src/
        ├── api/
        ├── components/
        ├── pages/
        ├── types/
        ├── App.tsx
        └── main.tsx
```

---

# Backend Architecture

The backend follows a layered architecture to separate HTTP handling from business logic.

```
Client
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ├── PostgreSQL
   └── Socket.IO
```

### Responsibilities

### Routes

* Define API endpoints
* Forward requests to controllers

### Controllers

* Handle HTTP requests and responses
* Validate request parameters
* Invoke service methods

### Services

* Execute business logic
* Perform database operations
* Broadcast real-time events through Socket.IO

### Config

* PostgreSQL connection configuration

### Socket

* Socket.IO initialization
* Shared Socket.IO instance

---

# Frontend Architecture

The frontend follows a component-based architecture.

```
Dashboard
     │
     ├── API Layer
     │
     └── DishCard Components
```

### Responsibilities

### Dashboard

* Fetches dishes
* Maintains application state
* Handles Socket.IO updates
* Coordinates user interactions

### DishCard

* Displays dish information
* Emits user actions through callbacks
* Contains no business logic

### API Layer

* Encapsulates all backend communication
* Keeps components independent of HTTP implementation

---

# Real-Time Updates

Whenever a dish's publish status changes:

1. The frontend sends a PATCH request.
2. The backend updates PostgreSQL.
3. The backend emits a `dishUpdated` event.
4. All connected clients receive the updated dish.
5. The UI updates automatically without requiring a page refresh.

---

# API Endpoints

### Get all dishes

```
GET /api/dishes
```

### Toggle publish status

```
PATCH /api/dishes/:id/toggle
```

---

# Database Schema

```
dishes
-------
dish_id
dish_name
image_url
is_published
```

---

# Running the Project

## Backend

```
cd backend
npm install
npm run dev
```

## Frontend

```
cd frontend
npm install
npm run dev
```

---

# Environment Variables

### Backend

```
DATABASE_URL=<your_postgresql_connection_string>
PORT=5000
```

### Frontend

```
VITE_API_BASE_URL=http://localhost:5000/api/dishes
VITE_SOCKET_URL=http://localhost:5000
```

---

# Design Decisions

While implementing the project, the focus was on keeping the architecture simple, maintainable, and appropriate for the problem size.

Some deliberate design choices include:

* Using a service layer to separate business logic from HTTP handling.
* Keeping React components focused on presentation while centralizing API communication.
* Using PostgreSQL with the `pg` driver instead of introducing an ORM for a simple data model.
* Using Socket.IO for real-time synchronization between connected clients.
* Avoiding unnecessary abstractions such as repository patterns, DTOs, or global state management to keep the codebase easy to understand and maintain.

The resulting structure balances separation of concerns with simplicity, making the project straightforward to extend while avoiding unnecessary complexity.
