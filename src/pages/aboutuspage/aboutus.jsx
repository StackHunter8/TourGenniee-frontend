import React from "react";
import Navbar from "../../Components/navbar/navbar";
import Footer from "../../Components/footer/footer";
import "./aboutus.css";
import Homepage_card from "../../Components/homepagecard/homepage_card";
import { FaPeopleGroup } from "react-icons/fa6";
import { FaLeaf } from "react-icons/fa";
import Photocard from "../../Components/photocard/photocard";
import Contactus from "../contactuspage/contactus";

export default function Aboutus() {
  return (
    <div className="homepage">
      <Navbar />
      <div className="about-section-outer">
        <div className="about-section">
          <h1 className="about-section-heading">
            {" "}
            Discovering the Heart of India, Sustainably.
          </h1>
          <h2 className="about-section-tagline">
            An AI-powered eco and cultural tourism platform for Jharkhand,
            India.
          </h2>
        </div>
      </div>
      <div className="about-section-down-info">
        <h1 className="jharkhand-explore-tagline">Our Mission</h1>
        <h2 className="jharkhand-explore-answer">
          To promote eco and cultural tourism in Jharkhand through technology,
          empowering local communities and preserving the state's rich heritage.
          We are passionate about showcasing the unseen beauty of Jharkhand to
          the world, one responsible journey at a time.
        </h2>
      </div>
      <div className="about-section-down-info">
        <h1 className="jharkhand-explore-tagline"> Our Vision</h1>
        <h2 className="jharkhand-explore-answer">
          We envision a future where Jharkhand is a premier destination for
          responsible travelers seeking authentic cultural experiences and
          pristine natural beauty. We are committed to making this vision a
          reality by connecting travelers with the heart of Jharkhand, fostering
          a global community that values and protects our shared heritage.
        </h2>
      </div>

      <div className="about-us-card-section">
        <Homepage_card
          card_icon={<FaPeopleGroup />}
          title={"Empowering Local Communities"}
          subTitle={
            "We partner with local artisans, guides, and homestays to ensure that the benefits of tourism are shared directly with the communities that make Jharkhand so special."
          }
        />

        <Homepage_card
          card_icon={<FaLeaf />}
          title={"Sustainable Tourism"}
          subTitle={
            "We are dedicated to promoting tourism practices that are environmentally friendly and culturally sensitive, helping to preserve Jharkhand's natural and cultural treasures for generations to come."
          }
        />

        
      </div>
      {/* authors-section */}
        <div className="dev-info-section">
          <h1 className="dev-info-tagline">Meet The Team</h1>
          <div className="dev-photo-sec">
            <Photocard photoImg={"https://res.cloudinary.com/dmvgxp742/image/upload/v1764997188/unnamed_a2awuh.webp"} Name={" Prof Tarranum Shaikh"} Destination={"Project Guide"} />
            <Photocard photoImg={"src/assets/parnika_img.jpg"} Name={"Parnika Pise"} Destination={"Team Leader"} />
            <Photocard photoImg={"https://res.cloudinary.com/dmvgxp742/image/upload/v1764964655/Passport_Photo_1_o85ewi.jpg"} Name={"Arundhati Gadekar"} Destination={"Team Member"} />
            <Photocard photoImg={"https://res.cloudinary.com/dmvgxp742/image/upload/v1764964651/IMG_20251205_212324_zzheop.jpg"} Name={"Awantika Karpe"} Destination={"Team Member"} />
          </div>
        </div>
        <Contactus/>
      <Footer />
    </div>
  );
}
