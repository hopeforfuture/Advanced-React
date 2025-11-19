import React from "react";

const Person = ({ name }) => {
  console.log("Render in person");
  return (
    <div>
      <h4>{name}</h4>
    </div>
  );
};

export default Person;
