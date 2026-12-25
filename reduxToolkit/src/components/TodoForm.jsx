import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todo.slice.js";

export default function TodoForm() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    dispatch(addTodo({ text: input }));
    setInput("");
  };

  return (
    <form onSubmit={addTodoHandler}>
      <input
        type="text"
        placeholder="Enter a Task"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
        }}
      />

      <button type="submit">Add Todo</button>
    </form>
  );
}

// dispatch uses a reducer to change/manipulate data in the store
