import React, { Component } from "react";
import "./Header.css";
import logo from "../images/techotlistlogo.png";

class Header extends Component {
  render() {
    return (
      <header className="navbar">
        <div className="logo">
           <img src={logo} alt="Techotlist Logo" className="logo-img" />
          
        </div>
        <nav>
          <ul>
            <li>Staffing Companies</li>
            <li>Job Search</li>
            <li>Recruiter ▼</li>
            <li>Bench Sales ▼</li>
            <li>Resources ▼</li>
          </ul>
        </nav>
        <div className="buttons">
          <button className="job-market">Job Market AI</button>
          <button className="get-started">Get Started!</button>
        </div>
      </header>
    );
  }
}

export default Header;
