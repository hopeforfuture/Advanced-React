import { useState, useEffect } from "react";

const useHookBasics = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  useEffect(() => {
    document.title = `Click ${count} times`;
  });

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={handleClick} className="btn">
        Click Me
      </button>
    </div>
  );
};

export default useHookBasics;
