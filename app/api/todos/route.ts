import { NextResponse } from "next/server";
import { getAllTasks, createTask } from "./store";

export async function GET() {
  const tasks = getAllTasks();
  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { title, description } = body as { title?: string; description?: string };

  if (!title || typeof title !== "string" || title.trim() === "") {
    return NextResponse.json(
      { error: "Missing required field: title" },
      { status: 400 }
    );
  }

  const task = createTask(title.trim(), description?.trim());
  return NextResponse.json(task, { status: 201 });
}
