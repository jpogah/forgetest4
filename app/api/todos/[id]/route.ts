import { NextResponse } from "next/server";
import { getTaskById, updateTask, deleteTask } from "../store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const task = getTaskById(id);

  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return NextResponse.json(task);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const task = getTaskById(id);

  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { title, description, completed } = body as {
    title?: string;
    description?: string;
    completed?: boolean;
  };

  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    return NextResponse.json(
      { error: "Title must be a non-empty string" },
      { status: 400 }
    );
  }

  const updated = updateTask(id, {
    title: title?.trim(),
    description: description !== undefined ? description?.trim() : undefined,
    completed,
  });

  return NextResponse.json(updated);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = deleteTask(id);

  if (!deleted) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  return new NextResponse(null, { status: 204 });
}
