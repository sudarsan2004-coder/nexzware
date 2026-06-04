import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navWrap">
      <nav className="navbar">
        <Link to="/" className="brand">
          <span className="brandMark">N</span>
          <span>
            <b>NEXZWARE</b>
            <small>Technology For Tomorrow</small>
          </span>
        </Link>

        <div className="navLinks">
          <NavLink to="/">Home</NavLink>
          <a href="/#services">Services</a>
          <NavLink to="/contact">Contact</NavLink>
          <a className="navBtn" href="tel:9791070214">Book a Call</a>
        </div>
      </nav>
    </header>
  );
}
