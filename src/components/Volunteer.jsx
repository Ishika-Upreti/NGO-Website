import React, { useState } from "react";
import "./Volunteer.css";

const Volunteer = () => {
  const [submitted, setSubmitted] = useState(false); 

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setSubmitted(true); 
  };

  return (
    <div className="volunteer-container">
      <h1 className="volunteer-title">Become a Volunteer</h1>
      <p className="volunteer-subtitle">
        Join us in making a meaningful difference!
      </p>

      <form className="volunteer-form" onSubmit={handleSubmit}> 
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="tel" placeholder="Phone Number" required />
        <textarea placeholder="Why do you want to volunteer?" required />
        <button type="submit">Submit</button>
      </form>

     
      {submitted && (
        <p className="submit-message">Form submitted successfully!</p>
      )}
    </div>
  );
};

export default Volunteer;
