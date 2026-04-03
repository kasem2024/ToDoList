import { tasks } from "@/lib/tasks";
import { Task } from "@/lib/types";

// PUT update task
export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const params = await context.params; 
  const id = Number(params.id);

  const body: Partial<Task> = await req.json();

  const index = tasks.findIndex(t => t.id === id);

  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...body };
    return new Response(JSON.stringify(tasks[index]), { status: 200 });
  }

  return new Response(JSON.stringify({ error: "Task not found" }), { status: 404 });
}

// DELETE task
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const params = await context.params;
  const id = Number(params.id);

  const index = tasks.findIndex(t => t.id === id);

  if (index !== -1) {
    tasks.splice(index, 1);
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }

  return new Response(JSON.stringify({ error: "Task not found" }), { status: 404 });
}