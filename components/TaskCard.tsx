"use client";

import { Task } from "@/lib/types";
import { Card, CardContent, Typography, Button, Select, MenuItem, Stack } from "@mui/material";

type Props = {
  task: Task;
  onDelete: (id: number) => void;
  onUpdate: (task: Task) => void;
};

export default function TaskCard({ task, onDelete, onUpdate }: Props) {
  return (
    <Card variant="outlined" sx={{ mb: 1 }}>
      <CardContent>
        <Stack spacing={1}>
          <Typography variant="subtitle1">{task.title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {task.description}
          </Typography>

          <Stack direction="row" spacing={1} justifyContent="space-between">
            <Button size="small" color="error" onClick={() => onDelete(task.id)}>
              Delete
            </Button>

            <Select
              size="small"
              value={task.column}
              onChange={(e) =>
                onUpdate({ ...task, column: e.target.value as Task["column"] })
              }
            >
              <MenuItem value="TO_DO">To Do</MenuItem>
              <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
              <MenuItem value="REVIEW">Review</MenuItem>
              <MenuItem value="DONE">Done</MenuItem>
            </Select>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}