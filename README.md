# TODO Web Application

A full-stack TODO application built with Next.js, TypeScript, and Tailwind CSS that supports creating, reading, updating, and deleting tasks.

## Features

- Create new TODOs with title and optional description
- Mark TODOs as complete/incomplete
- Edit existing TODOs inline
- Delete TODOs
- Filter by All/Active/Completed
- Responsive design

## Tech Stack

- **Next.js 14+** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React**

## Prerequisites

- Node.js 18+
- npm

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## How to Run

### Development

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build && npm start
```

## API Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | List all todos |
| POST | `/api/todos` | Create a todo |
| GET | `/api/todos/[id]` | Get a single todo |
| PUT | `/api/todos/[id]` | Update a todo |
| DELETE | `/api/todos/[id]` | Delete a todo |
