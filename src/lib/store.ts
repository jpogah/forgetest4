import { Todo } from "@/types/todo";

export const todos: Todo[] = [
  {
    id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    title: "Learn Next.js App Router",
    description: "Study the new App Router and route handlers in Next.js",
    completed: false,
    createdAt: "2025-01-15T10:00:00.000Z",
    updatedAt: "2025-01-15T10:00:00.000Z",
  },
  {
    id: "b2c3d4e5-f6a7-8901-bcde-f12345678901",
    title: "Build a REST API",
    description: "Create CRUD endpoints for a todo application",
    completed: true,
    createdAt: "2025-01-14T08:30:00.000Z",
    updatedAt: "2025-01-14T12:00:00.000Z",
  },
  {
    id: "c3d4e5f6-a7b8-9012-cdef-123456789012",
    title: "Write tests",
    completed: false,
    createdAt: "2025-01-13T14:00:00.000Z",
    updatedAt: "2025-01-13T14:00:00.000Z",
  },
];
