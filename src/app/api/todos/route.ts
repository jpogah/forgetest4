import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { todos } from "@/lib/store";

export async function GET() {
  const sorted = [...todos].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return NextResponse.json(sorted);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { title, description } = body as Record<string, unknown>;

  if (typeof title !== "string" || title.trim().length === 0) {
    return NextResponse.json(
      { error: "title is required and must be a non-empty string" },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const todo = {
    id: randomUUID(),
    title: title.trim(),
    description: typeof description === "string" ? description : undefined,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };

  todos.push(todo);

  return NextResponse.json(todo, { status: 201 });
}
