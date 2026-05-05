import React, { useEffect, useState } from "react";
import Navbar from "../../Components/navbar/navbar";
import "./homepage.css";
import Homepage_card from "../../Components/homepagecard/homepage_card";
import { HiOutlineSparkles, HiOutlineUsers } from "react-icons/hi";

import { LuBot } from "react-icons/lu";
import Footer from "../../Components/footer/footer";
import { useNavigate } from "react-router-dom";
import axios from "axios";
export default function Homepage() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/iternary");
  };

  const handleDestionations =()=>{
    navigate("/destinations");
  }

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/homepage/getallhomepagegridimages",
        );
        setImages(response.data);
        console.log(response.data);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching images" + error);
        setLoading(false);
      }
    };

    fetchImages();
  }, []);
  return (
    <div className="homepage">
      <Navbar />
      {/* hero section */}
      <div className="hero-section-outer">
        <div className="hero-section-inner-first">
          <h1 className="hero-section-heading">Jharkhand TourGenie</h1>
          <h2 className="hero-section-tagline">
            Your AI-powered guide to the heart of India.
          </h2>
        </div>
        <div className="hero-section-inner-second">
          <button onClick={handleClick} className="hero-button">
            Start Planning
          </button>
          <button onClick={handleDestionations} className="hero-button">
            Explore Destinations
          </button>
        </div>
      </div>

      {/* discover jharkhand  */}
      <div className="jharkhand-info-section">
        <h1 className="jharkhand-info-header">Discover Jharkhand</h1>
        <h3 className="jharkhand-info">
          A land blessed with untouched natural beauty, cascading waterfalls,
          sacred temples, and vibrant tribal traditions. Every corner reflects a
          unique blend of culture, heritage, and centuries-old stories waiting
          to be explored.From forested hills to serene valleys, Jharkhand offers
          an experience that feels raw, real, and deeply soulful. Step into a
          journey where nature, history, and culture come alive in the most
          unforgettable way.
        </h3>
      </div>

      {/* why exxplore jharkhand  */}

      <div className="jharkhand-explore-section">
        <h1 className="jharkhand-explore-tagline">Why Explore With Us ?</h1>
        <h2 className="jharkhand-explore-answer">
          Jharkhand is one of India’s most underrated travel destinations, known
          for its stunning waterfalls, dense forests, wildlife sanctuaries, and
          vibrant tribal culture. From popular attractions like Hundru Falls,
          Netarhat, and Betla National Park to hidden natural gems, the state
          offers unforgettable experiences for every traveler. Its rich
          heritage, peaceful landscapes, adventure opportunities, and
          eco-friendly tourism make Jharkhand a perfect getaway for nature
          lovers and culture seekers. Explore Jharkhand to discover authentic
          beauty, untouched locations, and a travel experience that truly stands
          apart.
        </h2>
      </div>
      {/* 
      {/* trial */}
      {/* <Homepage_card
        card_icon={<HiOutlineSparkles className="" />}
        title={"Plan Your Trip with AI"}
        subTitle={
          " Our AI-powered tool helps you create personalized itineraries based on your interests and preferences."
        } */}

      {/* card section */}
      <div className="homepage-cards-section">
        <Homepage_card
          card_icon={<HiOutlineSparkles />}
          title={"Plan Your Trip with AI"}
          subTitle={
            "Our AI-powered tool helps you create personalized itineraries based on your interests and preferences."
          }
          route={"/iternary"}
        />
        <Homepage_card
          card_icon={<HiOutlineUsers />}
          title={"Explore Local Culture"}
          subTitle={
            " Explore Jharkhand’s handicrafts, traditional jewelry, vibrant textiles, and unique local products."
          }
          route={"/"}
        />
        <Homepage_card
          card_icon={<LuBot />}
          title={"Your Virtual Jharkhand Guide"}
          subTitle={
            "Chat with our AI-powered assistant for quick tips, trip ideas, and seamless support throughout your visit."
          }
          route={"/"}
        />
      </div>

      {/* homepage image gallery */}
      <div className="homepage-gallery-section">
        <h1 className="homepage-gallery-tagline">Gallery</h1>
        <div className="homepage-gallery-grid">
          {/* {images.map((image) => {
            return (
              <div
                className="grid-square"
                style={{ backgroundImage: image.imgUrl }}
              ></div>
            );
          })} */}
           {images.length > 0
      ? images.map((image) => (
          <div
            key={image.id}
            className="grid-square"
            style={{
              backgroundImage: `url(${image.imgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>
        ))
      : // Render placeholders if images are not yet loaded
        Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="grid-square"
            style={{
              backgroundColor: "#e0e0e0",
              borderRadius: "8px",
              animation: "pulse 1.5s infinite",
            }}
          ></div>
        ))}

          {/* <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div>
          <div className="grid-square"></div> */}
        </div>
      </div>
      <Footer />
    </div>
  );
}
