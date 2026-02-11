# TODO Web Application

A full-stack TODO application built with Next.js 14, TypeScript, and Tailwind CSS. Supports full CRUD (create, read, update, delete) operations for managing your tasks.

## Features

- Create tasks with a title and optional description
- Mark tasks as complete or incomplete
- Edit task details inline
- Delete tasks with confirmation
- Responsive UI that works on desktop and mobile
- Tasks sorted by creation date

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React**

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
npm install
```

### Running the Dev Server

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Retrieve all todos |
| POST | `/api/todos` | Create a new todo |
| GET | `/api/todos/[id]` | Retrieve a single todo by ID |
| PUT | `/api/todos/[id]` | Update a todo by ID |
| DELETE | `/api/todos/[id]` | Delete a todo by ID |

## Note

This application uses **in-memory storage**, so all data will reset when the server restarts.
