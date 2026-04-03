"use client";

import { useState } from "react";
import { Task } from "@/lib/types";
import TaskCard from "./TaskCard";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { Paper, Typography, Stack } from "@mui/material";

type Props = {
  title: string;
  tasks: Task[];
  onDelete: (id: number) => void;
  onUpdate: (task: Task) => void;
};

// How many tasks to show initially per column
const INITIAL_VISIBLE_COUNT = 5;

export default function Column({ title, tasks, onDelete, onUpdate }: Props) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  // Load more tasks when scrolling to the bottom
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollTop + clientHeight >= scrollHeight - 5) {
      setVisibleCount((prev) => Math.min(prev + INITIAL_VISIBLE_COUNT, tasks.length));
    }
  };

  return (
    <Droppable droppableId={title}>
      {(provided) => (
        <Paper
          elevation={3}
          ref={provided.innerRef}
          {...provided.droppableProps}
          sx={{ p: 2, minHeight: 400, maxHeight: 600, overflowY: "auto" }}
          onScroll={handleScroll}
        >
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>

          <Stack spacing={1}>
            {tasks.slice(0, visibleCount).map((task, index) => (
              <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <TaskCard task={task} onDelete={onDelete} onUpdate={onUpdate} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </Stack>
        </Paper>
      )}
    </Droppable>
  );
}