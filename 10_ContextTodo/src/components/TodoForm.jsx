import { useState } from "react";
import { useTodo } from "../context";

export default function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTask } = useTodo();

  const add = (e) => {
    e.preventDefault();
    if (!todo) return;
    addTask({ id: Date.now(), todo: todo, isComplete: false });
    setTodo("");
  };

  return (
    <form className="todo-form" onSubmit={add}>
      <input
        type="text"
        placeholder="Write Todo..."
        value={todo}
        onChange={(e) => {
          setTodo(e.target.value);
        }}
      />
      <button type="submit">Add</button>
    </form>
  );
}
