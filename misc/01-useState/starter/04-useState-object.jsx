import { useState } from "react";

const UseStateObject = () => {
  const [person, setPerson] = useState({
    name: "Peter",
    age: 24,
    hobby: "Screamed at computer",
  });

  const displayPerson = () => {
    setPerson({
      /* name: "Susan",
      age: 28,
      hobby: "Reading books", */
      ...person,
      name: "Susan",
    });
  };

  const { name, age, hobby } = person;

  return (
    <>
      <h3>Name: {name}</h3>
      <h4>Age: {age}</h4>
      <h4>Enjoys: {hobby}</h4>
      <button type="button" className="btn" onClick={displayPerson}>
        Show John
      </button>
    </>
  );
};

export default UseStateObject;
