import React, { useState, Suspense } from "react";

const HeavyComponent = React.lazy(() => import("./components/HeavyComponent"));

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: 20 }}>
      <h1>React.memo + Lazy Loading Demo</h1>

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>

      <hr />

      <Suspense fallback={<h3>Loading heavy component...</h3>}>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}

export default App;
