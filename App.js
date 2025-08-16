import React, { useState } from "react";
import Profile from "./Profile";

function App() {
  const [count, setCount] = useState(0);

  // ✅ Fix: use count + 1 instead of count++
  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>React Debugging Example</h1>

      {/* ✅ Pass name and age */}
      <Profile name="Aryj" age={23} />

      {/* Button to increase the counter */}
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

export default App;
