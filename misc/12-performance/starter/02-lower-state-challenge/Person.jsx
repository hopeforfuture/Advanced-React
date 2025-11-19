const Person = ({ id, name }) => {
  console.log("Call from person");
  return (
    <div>
      <h4>
        {id} - {name}
      </h4>
    </div>
  );
};
export default Person;
