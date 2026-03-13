import { useEffect, useState } from "react";
import Todo from "./Todo";

export default function App() {
  // STATE
  const [todos, setTodos] = useState([]);
  const [content, setContent] = useState("");

  // FETCH TODOS
  useEffect(() => {
    const getTodos = async () => {
      const res = await fetch("/api/todos");
      const todos = await res.json();
      setTodos(todos);
    };

    getTodos();
  }, []);

  // CREATE TODO FUNCTION
  const createNewTodo = async (e) => {
    e.preventDefault();
    if (content.length > 3) {
      const res = await fetch("/api/todos", {
        method: "POST",
        body: JSON.stringify({ todo: content }),
        headers: { "Content-Type": "application/json" },
      });
      const newTodo = await res.json();

      setContent("");
      setTodos([...todos, newTodo]);
    }
  };

  // UI
  return (
    <main className="container">
      <h1 className="title">Awesome Todos</h1>

      {/* FORM */}
      <form className="form" onSubmit={createNewTodo}>
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter a new todo..."
          className="form__input"
          required
        />
        <button type="submit">Create Todo</button>
      </form>

      {/* TODOS LIST */}
      <div className="todos">
        {todos.length > 0 &&
          todos.map((todo) => (
            <Todo todo={todo} setTodos={setTodos} key={todo._id} />
          ))}
      </div>
    </main>
  );
}