import type { Todo } from "../types/todo";

interface TodoSummaryProps {
  todos: Todo[];
  deleteAllCompleted: () => void;
}

export default function TodoSummary({
  todos,
  deleteAllCompleted,
}: TodoSummaryProps) {
  const completedTodos = todos.filter((todo) => todo.completed === true);
  return (
    <div className="text-center space-y-2">
      <p>
        {completedTodos.length} / {todos.length} todos completed
      </p>
      {completedTodos.length > 0 && (
        <button
          className="text-red-500 hover:underline text-sm font-medium"
          onClick={deleteAllCompleted}
        >
          Delete all completed
        </button>
      )}
    </div>
  );
}
