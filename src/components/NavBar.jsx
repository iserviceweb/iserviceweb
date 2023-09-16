import React from "react";
import { Link } from "react-router-dom";
import About from "../pages/About";
import Technology from "../pages/Technology";
import Contact from "../pages/Contact";

function NavBar() {

  const NAV_LINKS = [
    {
      path: "/about",
      component: <About />,
      name: "About",
    },
    {
      path: "/technology",
      component: <Technology />,
      name: "Technology",
    },
    {
      path: "/contact",
      component: <Contact />,
      name: "Contact",
    },
  ];


  return (
    <div className="bg-slate-500 w-full p-3 flex justify-evenly border-2 border-red-400">
      {NAV_LINKS.map((link) => {
        return (
          <Link to={link.path} key={link.id}>
           {link.name}
          </Link>
        );
      })}
    

    </div>
  );
}

export default NavBar;
