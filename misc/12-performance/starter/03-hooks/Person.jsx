const Person = ({ name, id, removePerson }) => {
  console.log("Person Rendered");
  return (
    <div>
      <h4>{name}</h4>
      <button className="btn" onClick={() => removePerson(id)}>
        Remove
      </button>
    </div>
  );
};
export default Person;
