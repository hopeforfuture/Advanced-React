import { useState, createContext, useContext } from "react";
import NavLinks from "./NavLinks";

export const NavBarContext = createContext();
export const useAppContext = () => useContext(NavBarContext);

const Navbar = () => {
  const [user, setUser] = useState({ name: "Bob" });
  const logout = () => {
    setUser(null);
  };

  return (
    <NavBarContext.Provider value={{ user, logout }}>
      <nav className="navbar">
        <h5>CONTEXT API</h5>
        <NavLinks />
      </nav>
    </NavBarContext.Provider>
  );
};

export default Navbar;
