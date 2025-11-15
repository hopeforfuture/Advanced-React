import { useState } from "react";

const UseStateGotcha = () => {
  const [value, setValue] = useState(0);
  const handleClick = () => {
    /* setValue((prevState) => {
      const newState = prevState + 1;
      return newState;
    }); */

    setTimeout(() => {
      console.log("Clicked the button");
      setValue((prevState) => {
        const newState = prevState + 1;
        return newState;
      });
    }, 3000);
  };
  return (
    <div>
      <h2>{value}</h2>
      <button className="btn" onClick={handleClick}>
        Increase
      </button>
    </div>
  );
};

export default UseStateGotcha;
