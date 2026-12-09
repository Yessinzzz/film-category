import { NavLink } from "react-router-dom";
import "./Layout.css";

export function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/">Accueil</NavLink>
      <NavLink to="/films">Films</NavLink>
      <NavLink to="/films/ajouter">Ajouter</NavLink>
    </nav>
  );
}