import React, { useState } from "react";
import "./contactus.css";
import Navbar from "../../Components/navbar/navbar";
import Footer from "../../Components/footer/footer";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import Mapcomponent from "../../Components/mapcomponent/mapcomponent";
import axios from "axios";

export default function Contactus() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");


  const mapurl= "https://www.google.com/maps/place/Karamveer+Bhaurao+Patil+College+of+Engineering/@17.690762,74.0131747,17.12z/data=!4m6!3m5!1s0x3bc239e8fb3221f3:0x596ce6764a0160ec!8m2!3d17.6908436!4d74.0152806!16s%2Fg%2F1hdzs5snr?entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D";

  function handleInputName(event) {
    console.log(event.target.value);

    setName(event.target.value);
  }
  
  function handleInputEmail(event) {
    console.log(event.target.value);

    setEmail(event.target.value);
  }
  
  function handleInputMessage(event) {
    console.log(event.target.value);

    setMessage(event.target.value);
  }


  const handleSubmit = async(e) => {
    //it prevents the page from getting refreshed
    e.preventDefault();
    console.log("in handle Submit /submmiyt function called");
    if (name.length == 0) {
      alert("Enter Name");
      return;
    }

    if (email.length == 0 || !email.includes("@") || !email.includes("gmail.com")) {
      alert("Enter  valid email");
      return;
    }

    if (message.length == 0) {
      alert("Please Type Message");
      return;
    }

    let data ={
      name : name,
      email : email,
      message : message
    }
   

    console.log("data is" + data);
 
    
    try{

      const postMessages = await axios.post("http://localhost:8080/api/contactus/savemessages",data)
      console.log(postMessages.data);
      alert("Form submitted successfully");
      setName('');
      setEmail('');
      setMessage('');
    }catch(err){
      console.error("failed to send!!"+err);
      alert("unable to Contact!")
      
    }
    
     
  };

  return (
    <div className="contact-us-section">
      {/* <Navbar /> */}
      <div className="contact-us-info">
        <h1 className="contact-us-info-tagline">Get in Touch</h1>
        <h2 className="contact-us-para">
          We're here to help you plan your adventure in Jharkhand. Reach out
          with any questions or inquiries.
        </h2>
      </div>
      <div className="contact-us-form-section">
        <form className="form-section" onSubmit={(e)=>{handleSubmit(e)}}>
          <h1 className="form-title">Send us a Message</h1>
          <h1 className="input-title"> Name</h1>
          <input
            type="text"
            placeholder="Enter your full name"
            className="input-field"
            value={name}
            onChange={(e) => {handleInputName(e);}}
          />
          <h1 className="input-title">Email</h1>
          <input
            type="email"
            placeholder="Enter your Email"
            className="input-field"
            value={email}
            onChange={(e)=>{handleInputEmail(e);}}
          />
          <h1 className="input-title">Message</h1>
          <textarea
            type="text"
            placeholder="Type Your Message"
            className="message-input"
            value={message}
            maxLength={500}
            onChange={(e)=>{handleInputMessage(e);}}
          />
          <button type="submit" className="form-submit-button">Send Message</button>
        </form>

        <div className="contact-sec-section">
          <div className="contactinfo-section">
            <h1 className="contactinfo-title">Our Contact Information</h1>
            <div className="contact-icon-container">
              <FiPhone className="contact-icon" />
              <div className="contact-credentials">
                <h1 className="contact-source">Phone</h1>
                <h2 className="contact-reach">90109999343</h2>
              </div>
            </div>
            <div className="contact-icon-container">
              <FiMail className="contact-icon" />
              <div className="contact-credentials">
                <h1 className="contact-source">Email</h1>
                <h2 className="contact-reach">
                  tourgenie.travelguide@gmail.com
                </h2>
              </div>
            </div>
            <div className="contact-icon-container">
              <FiMapPin className="contact-icon" />
              <div className="contact-credentials">
                <h1 className="contact-source">Address</h1>
                <h2 className="contact-reach">90109999343</h2>
              </div>
            </div>
          </div>
          {/* find us */}
          <div className="findme-section">
            <h1 className="contactinfo-title">Find Us</h1>
            <Mapcomponent  mapUrl={ mapurl} mapImg = {"src/assets/contact_us_map_img.jpg"}/>
          </div>
        </div>
      </div>
      {/* <Footer /> */}
    </div>
  );
}
