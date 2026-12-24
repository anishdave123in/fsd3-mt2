import { NavLink } from "react-router-dom";

export default function Navbar() {
  const cls = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <span className="brand">Campus Facility Complaints</span>
        <nav className="nav">
          <NavLink to="/" end className={cls}>Dashboard</NavLink>
          <NavLink to="/submit" className={cls}>Submit complaint</NavLink>
          <NavLink to="/complaints" className={cls}>All complaints</NavLink>
        </nav>
      </div>
    </header>
  );
}
