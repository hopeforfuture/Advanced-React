import { useState } from "react";
import { data } from "../../data";

const UserChallenge = () => {
  const [name, setName] = useState("");
  const [users, setUsers] = useState(data);
  let updateUsers = [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) {
      return;
    }

    const fakeId = Date.now();
    const obj = { id: fakeId, name };

    updateUsers = [...users, obj];
    setUsers(updateUsers);
    setName(""); // clear input after submit
  };

  const removeUser = (id) => {
    const updateUsers = users.filter((person) => person.id !== id);
    setUsers(updateUsers);
  };

  return (
    <div>
      <form className="form" onSubmit={handleSubmit}>
        <h4>Add User</h4>
        <div className="form-row">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-input"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-block">
          submit
        </button>
      </form>
      {/* render users below */}
      <p>List Of Users</p>
      <ul>
        {users &&
          users.map((user, index) => {
            return (
              <div key={user.id}>
                <p>Name: {user.name}</p>
                <button className="btn" onClick={() => removeUser(user.id)}>
                  Remove
                </button>
              </div>
            );
          })}
      </ul>
    </div>
  );
};
export default UserChallenge;
