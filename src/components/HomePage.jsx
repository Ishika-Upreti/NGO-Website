import React from "react";
import "./HomePage.css";

const HomePage = () => {
  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Welcome to Basti Ki Pathshala</h1>
        <p>Empowering communities through education and compassion.</p>
      </div>

      <div className="home-about">
        <h2>About Us</h2>
        <p>
          Basti Ki Pathshala is a community-driven initiative aimed at providing
          free education to underprivileged children. We believe that education is a
          powerful tool for change, and our mission is to bring it to every child who
          needs it most.
        </p>
      </div>

      <div className="home-volunteer-cta">
        <h3>Want to make a difference?</h3>
        <p>Join us as a volunteer and help brighten someone’s future.</p>
        <a href="/volunteer" className="volunteer-button">Become a Volunteer</a>
      </div>
    </div>
  );
};

export default HomePage;
