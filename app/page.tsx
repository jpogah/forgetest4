"use client";

import { useEffect, useState } from "react";
import AddTodoForm from "./components/AddTodoForm";
import TodoItem, { Todo } from "./components/TodoItem";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-indigo-600 mb-8">
          TODO App
        </h1>

        <div className="mb-8">
          <AddTodoForm onAdd={fetchTodos} />
        </div>

        <div className="space-y-4">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No tasks yet</p>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={fetchTodos}
                onDelete={fetchTodos}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}
