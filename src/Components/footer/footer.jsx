import React from "react";
import "./footer.css";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <div className="footer">
        <ul className="section">
          <li ><img src="src\assets\tour_gennie_logo.png" alt=""  className="tourgennie-logo"/></li>
          <li className="section-subtitle">
            {" "}
            Your AI-powered guide to the heart of India.
          </li>
        </ul>
        <ul className="section">
          <li className="section-title">Quick Links</li>
          <li className="section-subtitle"> <Link to ="/aboutus">About us</Link></li>
          <li className="section-subtitle" > <Link to = "/contactus">Contact Us</Link></li>
          <li className="section-subtitle"> <Link to  = "/refundpolicy">Refund Policy</Link></li>
          <li className="section-subtitle"> <Link to = "/termsandconditions"> Terms of Service</Link></li>
        </ul>
        <ul className="section">
          <li className="section-title"> <Link to= "/">Explore</Link></li>
          <li className="section-subtitle"> <Link to = "/destinations"> Destinations </Link></li>
          <li className="section-subtitle"> <Link to = "/iternary">Plan your Trip</Link></li>
          <li className="section-subtitle">   Chatbot Assitant</li>
          <li className="section-subtitle"> <Link to = "/market"> Shop</Link> </li>
        </ul>
        <ul className="section">
          <li className="section-title">Follow Us</li>
          <div className="social-logos">
            <FaFacebook className="icon" />
            <FaTwitter className="icon" />
            <FaInstagram className="icon" />
          </div>
        </ul>
      </div>
      <h1 className="copyright">
        {" "}
        © 2026 Jharkhand TourGennie. All rights reserved.
      </h1>
    </>
  );
}
