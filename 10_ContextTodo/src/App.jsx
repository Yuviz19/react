import { useState, useEffect } from "react";
import { TodoProvider } from "./context";
import { TodoForm, TodoItem } from "./components";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));
    return todos && todos.length > 0 ? todos : [];
  });
  const addTask = (task) => {
    setTasks((prev) => [...prev, { ...task, id: Date.now() }]);
  };

  const updateTask = (id, todo) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          return { ...task, todo: todo.todo };
        }

        return task;
      }),
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo,
      ),
    );
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <TodoProvider
      value={{ tasks, addTask, updateTask, deleteTask, toggleComplete }}
    >
      <div className="app">
        <h1 className="title">Manage Your Todos</h1>
        <TodoForm />
        <div className="todo-list">
          {tasks.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
          {tasks.length === 0 && (
            <p className="empty">No todos yet. Add one above!</p>
          )}
        </div>
      </div>
    </TodoProvider>
  );
}
