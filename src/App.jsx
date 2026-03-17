import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Increment Counter</h1>
      <h2>{count}</h2>

      <button onClick={increment}>➕ Increment</button>
    </div>
  );
}

export default App;