import React from "react";
import "./contacts.css";

function Contacts() {
  return (
    <div className="contact-page">
      <h1>Talk to us</h1>
      <p>Let's discuss how we can work together.</p>

      <form>
        <label>Name</label>
        <input type="text" placeholder="Enter your name" />

        <label>Email</label>
        <input type="email" placeholder="Enter your email" />

        <label>Phone Number</label>
        <input type="tel" placeholder="Enter phone number" />

        <label>Company Name</label>
        <input type="text" placeholder="Enter company name" />

        <label>Message</label>
        <textarea placeholder="How can we help you?"></textarea>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Contacts;
