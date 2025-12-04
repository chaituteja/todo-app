import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  handleComplete: (id: number, completed: boolean) => void;
  handleDelete: (id: number) => void;
}

export default function TodoList({
  todos,
  handleComplete,
  handleDelete,
}: TodoListProps) {
  const sortedTodos = todos.sort((a, b) => {
    if (a.completed === b.completed) {
      return b.id - a.id;
    }
    return a.completed ? 1 : -1;
  });
  return (
    <>
      {sortedTodos.length === 0 && (
        <p className="text-center text-sm text-gray-500">No todo, add one !</p>
      )}
      <div className="space-y-2">
        {sortedTodos.map((todo: Todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onCompletedChange={handleComplete}
            deleteTodo={handleDelete}
          />
        ))}
      </div>
    </>
  );
}
