import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const increaseCounter = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <button className="btn" onClick={increaseCounter}>
        Count {count}
      </button>
    </div>
  );
};

export default Counter;
