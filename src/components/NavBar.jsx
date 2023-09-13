import React from "react";
import { Link } from "react-router-dom";
import About from "../pages/About";
import Technology from "../pages/Technology";
import Contact from "../pages/Contact";

function NavBar() {
  return (
    <div className="bg-slate-500 w-full p-3 flex justify-evenly border-2 border-red-400">
      <Link to="/about" component={<About />}>
        About
      </Link>
      <Link to="/technology" component={<Technology />}>
        Technology
      </Link>
      <Link to="/contact" component={<Contact />}>
        Contact
      </Link>
    </div>
  );
}

export default NavBar;
