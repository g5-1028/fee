import React, { useState } from "react";

function Counter2(p) {
  const [count, setCount] = useState(0);

  function handleClick1() {
    setCount((ps) => ps + 1);
  }

  function handleClick2() {
    setCount((ps) => ps - 1);
  }

  return (
    <section className="fyc bg1">
      <div className="frx" style={{ border: "1px solid" }}>
        <button onClick={handleClick1}>{p.x}</button>
        <span style={{ width: "3rem", textAlign: "center" }}>{count}</span>
        <button onClick={handleClick2}>{p.y}</button>
      </div>
    </section>
  );
}

export default Counter2;