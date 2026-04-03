export type Task = {
  id: number;
  title: string;
  description: string;
  column: "TO_DO" | "IN_PROGRESS" | "REVIEW" | "DONE";
};