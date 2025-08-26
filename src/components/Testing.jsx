import React from "react";
import "../styles/testing.css";

const Home = () => {
  return (
    <section className="home">
      <div className="home-content">
        <div className="text-section">
          <h1>
            Hi, I'm <span className="highlight">Your Name</span>
          </h1>
          <h2 className="subtitle">A Passionate Developer<span className="cursor">|</span></h2>
          <p>
            I love building beautiful and functional web applications with modern technologies.
          </p>
          <div className="buttons">
            <a href="#projects" className="btn primary">View My Work</a>
            <a href="#contact" className="btn secondary">Contact Me</a>
          </div>
        </div>

        <div className="image-section">
          <div className="profile-pic"></div>
        </div>
      </div>
    </section>
  );
};

export default Home;
