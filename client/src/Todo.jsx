import React from "react";

export default function Todo({ todo, setTodos }) {

  const updateTodo = async (todoId, currentStatus) => {
    const nextStatus = !currentStatus;

    try {
      const res = await fetch(`/api/todos/${todoId}`, {
        method: "PUT",
        body: JSON.stringify({ status: nextStatus }),
        headers: { "Content-Type": "application/json" },
      });

      const json = await res.json();

      if (json.acknowledged) {
        setTodos((prev) =>
          prev.map((t) =>
            t._id === todoId ? { ...t, status: nextStatus } : t
          )
        );
      }
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const deleteTodo = async (todoId) => {
    try {
      const res = await fetch(`/api/todos/${todoId}`, {
        method: "DELETE",
      });

      const json = await res.json();

      if (json.acknowledged) {
        setTodos((prev) => prev.filter((t) => t._id !== todoId));
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="todo">
      <p style={{ textDecoration: todo.status ? "line-through" : "none" }}>
        {todo.todo}
      </p>

      <div className="mutations">
        <button
          type="button"
          className="todo__status"
          onClick={() => updateTodo(todo._id, todo.status)}
        >
          {todo.status ? "☑" : "☐"}
        </button>

        <button
          type="button"
          className="todo__delete"
          onClick={() => deleteTodo(todo._id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}