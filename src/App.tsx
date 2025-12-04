import "./App.css";
import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import TodoSummary from "./components/TodoSummary";
import useTodos from "./hooks/useTodos";

function App() {
  const {
    todos,
    addTodo,
    handleComplete,
    handleDelete,
    handleDeleteCompleted,
  } = useTodos();

  return (
    <main className="py-10 h-screen space-y-5 overflow-y-auto">
      <h1 className="font-bold text-3xl text-center">Your Todos</h1>
      <div className="max-w-lg mx-auto bg-slate-100 rounded-md p-5 space-y-6">
        <AddTodoForm onSubmit={addTodo} />
        <TodoList
          todos={todos}
          handleComplete={handleComplete}
          handleDelete={handleDelete}
        />
      </div>
      <TodoSummary todos={todos} deleteAllCompleted={handleDeleteCompleted} />
    </main>
  );
}

export default App;
