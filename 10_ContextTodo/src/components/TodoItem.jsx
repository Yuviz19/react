import { useState } from "react";
import { useTodo } from "../context";

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const { deleteTask, toggleComplete, updateTask } = useTodo();

  const editTodo = () => {
    updateTask(todo.id, { ...todo, todo: todoMsg });
  };

  const toggleCompleted = () => {
    toggleComplete(todo.id);
  };

  return (
    <div className={`todo-item${todo.isComplete ? " todo-item--complete" : ""}`}>
      <input
        type="checkbox"
        checked={todo.isComplete}
        onChange={toggleCompleted}
      />
      <input
        type="text"
        className="todo-item__text"
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />
      {/* Edit, Save Button */}
      <button
        className="todo-item__action"
        onClick={() => {
          if (todo.isComplete) return;

          if (isTodoEditable) {
            editTodo();
          } else setIsTodoEditable((prev) => !prev);
        }}
        disabled={todo.isComplete}
      >
        {isTodoEditable ? "📁" : "✏️"}
      </button>
      {/* Delete Todo Button */}
      <button
        className="todo-item__action"
        onClick={() => deleteTask(todo.id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItem;
