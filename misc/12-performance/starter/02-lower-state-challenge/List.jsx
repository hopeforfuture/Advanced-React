import Person from "./Person";

const List = ({ people }) => {
  console.log("Call from List");
  return (
    <div>
      {people.map((person) => {
        return <Person key={person.id} {...person} />;
      })}
    </div>
  );
};
export default List;
