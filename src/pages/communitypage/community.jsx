import React, { useState } from 'react';
import './community.css';
import Navbar from '../../Components/navbar/navbar';
import Footer from '../../Components/footer/footer';
import { MdAttachEmail, MdEmail } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

export default function Community() {
  const [showForm, setShowForm] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  

  function handleRegesterNav(){
      console.log("in rehessrter community button");
    navigate("/communityregester");
    
  }
  return (
    <div className='community-section'>
        <Navbar/>
         <div className="community-section-outer">
        <div className="about-section">
          <h1 className="about-section-heading">
            Join the Jharkhand Community
          </h1>
          <h2 className="about-section-tagline">
           Become a part of our growing network and showcase the beauty of the "Land of Forests" to the world.
          </h2>
        </div>

       

       

       <button className='community-button' onClick={handleRegesterNav}>Join Community</button>
      </div>
      {showForm && (
        <div className="overlay">
          <div className="form-popup">
            <h2>Register</h2>

            <form >
              <input type="text" name="name" placeholder="Name" required />
              <input type="text" name="city" placeholder="City" required />

              <button type="submit">Submit</button>
              <button
                type="button"
                className="close-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="about-section-down-info">
        <h1 className="jharkhand-explore-tagline">Increase visibility and grow your business</h1>
        <h2 className="jharkhand-explore-answer">
          Expand your reach beyond local boundaries and position your hotel in front of a wider audience. Our platform helps you present your property professionally, increasing trust, visibility, and booking opportunities.
        </h2>
      </div>

       <div className="about-section-down-info">
        <h1 className="jharkhand-explore-tagline">Increase visibility and grow your business</h1>
        <h2 className="jharkhand-explore-answer">
          Expand your reach beyond local boundaries and position your hotel in front of a wider audience. Our platform helps you present your property professionally, increasing trust, visibility, and booking opportunities.
        </h2>
      </div>

      <div className='enquiry'>

        <h1 className='equiry-title'>For Detailed Enquiry</h1>
        <h2 className='enquiry-subtitle'> Kindly mail us </h2>
        <div className='mail-section'><MdEmail className='email'></MdEmail><h2 className='email'>tourgenie.travelguide@gmail.com</h2></div>
      </div>

      
      <Footer/>
    </div>
  )
}
