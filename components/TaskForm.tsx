"use client";

import { useState } from "react";
import { Task } from "@/lib/types";
import {TextField, Button, Stack } from "@mui/material";

type Props = {
  onCreate: (task: Omit<Task, "id">) => void;
};

export default function TaskForm({ onCreate }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAddTask = () => {
    if (!title.trim()) return;

    onCreate({
      title,
      description,
      column: "TO_DO",
    });

    setTitle("");
    setDescription("");
  };

  return (
    <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
      <TextField
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        size="small"
        fullWidth
      />

      <TextField
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        size="small"
        fullWidth
      />

      <Button variant="contained" color="primary" onClick={handleAddTask}>
        Add
      </Button>
    </Stack>
  );
}