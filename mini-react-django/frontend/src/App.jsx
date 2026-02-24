import { useEffect, useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  // load todos
  const loadTodos = () => {
    fetch("/api/todos/")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  };

  useEffect(() => {
    loadTodos();
  }, []);

  // add todo
  const addTodo = () => {
    fetch("/api/todos/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    }).then(() => {
      setTitle("");
      loadTodos();
    });
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Mini Todo 🚀</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New todo"
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
}
