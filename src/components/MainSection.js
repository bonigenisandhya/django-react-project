import React, { Component } from "react";
import "./MainSection.css";

class MainSection extends Component {
  render() {
    return (
      <main className="main-section">
        <section className="hero">
          <h1>Connect. Hire. Get Hired.</h1>
          <p>in the US IT Consulting Space.</p>
          <p>The first AI enabled networking platform connecting recruiters and talent.</p>
          <div className="buttons">
            <button>Search for Jobs</button>
            <button>Search for Talent</button>
          </div>
          <input type="text" placeholder="Search for Jobs using Job Title" />
        </section>

        <section className="ecosystem">
          <h2>Explore our Ecosystem</h2>
          <p>
            A comprehensive platform designed to connect talent with opportunity
            in the tech industry.
          </p>

          <div className="cards">
            <div className="card">
              <h3>Recruiters</h3>
              <p>Access a vast pool of IT talent and streamline your hiring process.</p>
            </div>
            <div className="card">
              <h3>Bench Sales</h3>
              <p>Utilize data-driven insights to target and engage candidates effectively.</p>
            </div>
            <div className="card">
              <h3>Jobseekers</h3>
              <p>Discover exciting tech roles tailored to your skills and get matched with employers.</p>
            </div>
            <div className="card">
              <h3>Network</h3>
              <p>Expand your professional circle, collaborate, and stay updated on trends.</p>
            </div>
          </div>
        </section>
      </main>
    );
  }
}

export default MainSection;
