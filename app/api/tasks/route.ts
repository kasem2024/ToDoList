import { tasks } from "@/lib/tasks";
import { Task } from "@/lib/types";

// GET all tasks
export async function GET(): Promise<Response> {
  return new Response(JSON.stringify(tasks), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// POST new task
export async function POST(req: Request): Promise<Response> {
  const body: Omit<Task, "id"> = await req.json();

  const newTask: Task = {
    id: Date.now(), // simple unique id
    ...body,
  };

  tasks.push(newTask);

  return new Response(JSON.stringify(newTask), {
    status: 201,
    headers: { "Content-Type": "application/json" },
  });
}