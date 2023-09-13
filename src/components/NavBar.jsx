import React from 'react'
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <div className="bg-slate-500 w-full p-3 flex justify-evenly">
      <a href="">About</a>
      <a href="">Technology</a>
      <a href="">Contact</a>
    </div>
  );
}

export default NavBar