import React, { useState } from "react";
import { data } from "../../../data";
import Counter from "./Counter";
import List from "./List";

const LowerState = () => {
  const [people, setPeople] = useState(data);

  return (
    <div>
      <Counter />
      <List people={people} />
    </div>
  );
};

export default LowerState;
