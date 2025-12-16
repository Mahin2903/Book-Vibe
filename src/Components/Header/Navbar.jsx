import React from 'react';
import { Link, Links } from 'react-router';

const Navbar = () => {
    return (
        <div className="navbar bg-base-100 ">
  <div className="navbar-start">
    <div className="dropdown">
      
      
    </div>
    <a className="btn btn-ghost text-xl">Book Vibe</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 items-center">

      <Link to="/"><li><button className="btn btn-outline btn-success mr-4">Home</button></li></Link>
      <Link to="/Readlist"><li>Listed Books</li></Link>
    
      <li><a>Pages to read</a></li>
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn mr-4 bg-[#23be0a] text-white">Sign in</a>
    <a className="btn bg-[#59c6d2] text-white">Sign up</a>
  </div>
</div>
    );
};

export default Navbar;