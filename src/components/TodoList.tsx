import type { Todo } from "../types";
import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  nowMs,
  onToggleCompleted,
  onRequestDelete,
  deletingId,
  animateInId,
}: {
  todos: Todo[];
  nowMs: number;
  onToggleCompleted: (id: string) => void;
  onRequestDelete: (id: string) => void;
  deletingId?: string | null;
  animateInId?: string | null;
}) {
  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          nowMs={nowMs}
          onToggleCompleted={onToggleCompleted}
          onRequestDelete={onRequestDelete}
          deleting={deletingId === todo.id}
          animateIn={animateInId === todo.id}
        />
      ))}
    </div>
  );
}

