// listing all the todos (getting the value of state from the store)

import { useSelector, useDispatch } from "react-redux";
import { removeTodo /*updateTodo*/ } from "../features/todo/todo.slice.js";

export default function Todos() {
  const todos = useSelector((state) => state.todoReducer.todos);
  const dispatch = useDispatch();

  return (
    <div>
      <p>Tasks: </p>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            {t.text}
            <button
              type="button"
              onClick={() => dispatch(removeTodo({ id: t.id }))}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
