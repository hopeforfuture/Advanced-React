import { useState } from "react";

const ShortCircuitOverview = () => {
  // falsy
  const [text, setText] = useState("");
  // truthy
  const [name, setName] = useState("Susan");

  const codeExample = text || "hello world";

  return (
    <div>
      <h4>Falsy OR : {text || "Hello World"} </h4>
      <h4>Falsy AND : {text && "Hello World"} </h4>
      <h4>TRUTHY OR : {name || "Hello World"} </h4>
      <h4>TRUTHY AND : {name && "Hello World"} </h4>
      <p>{codeExample}</p>
    </div>
  );
};
export default ShortCircuitOverview;
