import React from "react";
import { NavLink } from "react-router";
import './Navbar.css';
function Navbar(){
    return(
        <div>
        <nav>
            <h1>Portfolio</h1>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="about" end>About</NavLink>
            <NavLink to="/contact" end>Contact</NavLink>
            <NavLink to="/projects" end>Projects</NavLink>
            <NavLink to="/skills" end>Skills</NavLink>
            <NavLink to="/education" end>Education</NavLink>
            
        </nav>
           
        </div>
    );
}
export default Navbar;