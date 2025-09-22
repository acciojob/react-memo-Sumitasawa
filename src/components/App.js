import React, { useState } from "react";
import UseMemoExample from "./UseMemo";
import ReactMemoExample from "./ReactMemo";

function App() {
  const [todos, setTodos] = useState([]);
  const [count, setCount] = useState(0);

  const addTodo = () => {
    setTodos((prev) => [...prev, "New Todo"]);
  };

  return (
    <div>
      <h1>React.useMemo</h1>

      <h2>My todos</h2>
      <button onClick={addTodo}>Add Todo</button>
      <ul>
        {todos.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>

      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>

      <UseMemoExample count={count} />

      <hr />
      <ReactMemoExample />
    </div>
  );
}

export default App;
