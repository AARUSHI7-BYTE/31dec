import React from "react";

function HeavyComponent() {
  console.log("Heavy Component Rendered");

  return (
    <div style={{ marginTop: 20, padding: 20, background: "#eee" }}>
      <h2>Heavy Component</h2>
      <p>This component should NOT re-render when the counter changes.</p>
    </div>
  );
}

export default React.memo(HeavyComponent);