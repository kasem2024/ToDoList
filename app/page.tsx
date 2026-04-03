"use client";

import { useState, useMemo } from "react";
import { useTasks } from "@/hooks/useTasks";
import TaskForm from "@/components/TaskForm";
import Column from "@/components/Column";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { Box, Grid, Typography, TextField } from "@mui/material";
import { Task } from "@/lib/types";
import Footer from "@/components/Footer";

export default function DashboardPage() {
  const { data = [], create, update, remove } = useTasks();
  const [searchQuery, setSearchQuery] = useState("");

  // Handle drag-and-drop between columns
  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    if (source.droppableId !== destination.droppableId) {
      const task = data.find((t) => t.id.toString() === draggableId);
      if (task) {
        update.mutate({
          ...task,
          column: destination.droppableId as Task["column"],
        });
      }
    }
  };

  // Columns to display
  const columns: Task["column"][] = ["TO_DO", "IN_PROGRESS", "REVIEW", "DONE"];

  // Filter tasks based on search query
  const filteredTasks = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return data.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
    );
  }, [data, searchQuery]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Main dashboard content */}
      <Box sx={{ maxWidth: 1200, mx: "auto", p: 2, flex: "1 0 auto" }}>
        <Typography variant="h4" gutterBottom>
          ToDo Dashboard
        </Typography>

        {/* Search bar */}
        <Box sx={{ mb: 2 }}>
          <TextField
            label="Search tasks..."
            variant="outlined"
            fullWidth
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </Box>

        {/* Task creation form */}
        <Box sx={{ mb: 3 }}>
          <TaskForm onCreate={(task) => create.mutate(task)} />
        </Box>

        {/* Drag-and-drop columns */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Grid container spacing={2}>
            {columns.map((col) => (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <Grid item xs={12} sm={6} md={3} key={col} {...({} as any)}>
                <Column
                  title={col}
                  tasks={filteredTasks.filter((t) => t.column === col)}
                  onDelete={(id) => remove.mutate(id)}
                  onUpdate={(task) => update.mutate(task)}
                />
              </Grid>
            ))}
          </Grid>
        </DragDropContext>
      </Box>

      {/* Footer */}
      <Footer/>
    </Box>
  );
}