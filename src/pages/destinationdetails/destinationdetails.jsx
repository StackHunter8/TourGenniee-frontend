import React, { useEffect, useState } from 'react';
import './destinationdetails.css'
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../Components/navbar/navbar';
import Mapcomponent from '../../Components/mapcomponent/mapcomponent';
import Footer from '../../Components/footer/footer';

export default function Destinationdetails() {

    const { id } = useParams(); // Get destination id from URL
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate()
    function handleAiButton(){
        navigate('/iternary');
    }
  

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/destinations/getdestinationbyid/${id}`)
      .then((res) => {
        setDestination(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching destination details:", err);
        setLoading(false);
      });
  }, [id]);

  const handleRoadRoute = () => {
  window.open(
    `https://www.google.com/maps/dir/?api=1&destination=${destination.name}&travelmode=driving`,
    "_blank"
  );
};

const handleTrainRoute = () => {
  window.open(
    `https://www.google.com/maps/dir/?api=1&destination=${destination.name}&travelmode=transit`,
    "_blank"
  );
};

  if (loading) return <div>Loading destination details...</div>;
  if (!destination) return <div>Destination not found!</div>;

  
  
  return (
     <div className="homepage">
      {/* Hero Section */}
      <Navbar/>
      
      <div
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 40%), url(${destination.mainImageUrl})`,
        }}
      >
        <div className="hero-text">
          <h1 className='dest-name'>{destination.name}</h1>
          <p className='dest-subtitle'>{destination.subtitle}</p>
        </div>
      </div>

      {/* Image Gallery */}
      <div className='gallery-section'>



      <h2 className='image-gallary-title'>Image Gallery</h2>
      <div className="image-gallery">
        {destination.images?.map((imgObj, i) => (
          <div
            key={i}
            className="gallery-item"
            style={{ backgroundImage: `url(${imgObj.imageUrl})` }}
          />
        ))}
      </div>
      </div>

      {/* Overview */}
      <div className='overview-section'>

      <h2 className='image-gallary-title'>Overview</h2>
      <div className="overview">
        
          <div className='overview-card'>
            <h3 className='overview-card-title'>Cultural Significance</h3>
            <p className='overview-card-info'>{destination.culturalSignificance}</p>
            
          </div>

           <div className='overview-card'>
            <h3 className='overview-card-title'>Ecological Importance</h3>
            <p className='overview-card-info'>{destination.ecologicalImportance}</p>
            
          </div>


           <div className='overview-card'>
            <h3 className='overview-card-title'>Quick Facts</h3>
            <p className='overview-card-info'>{destination.quickFacts}</p>
            
          </div>
        
           <div className='overview-card'>
            <h3 className='overview-card-title'>Best time to visit</h3>
            <p className='overview-card-info'>{destination.bestTimeToVisit}</p>
            
          </div>
      </div>
      </div>

     

      {/* Sticky Bottom Button */}
      <div className="bottom-button">
        <button className='form-submit-button' onClick={handleAiButton}>Plan My Trip with AI</button>
      </div>


      <div className='destination-details-map'>
            <h1 className='jharkhand-explore-tagline'>Find your routes here!!</h1>
            <div className='destination-details-map-navigation-section'>

            <button className='destination-details-map-navigation-section-button' onClick={handleRoadRoute}>By Road</button>
            <button className='destination-details-map-navigation-section-button' onClick={handleTrainRoute}>By Train</button>
            </div>
            <Mapcomponent mapUrl={destination.mapUrl} mapImg={destination.mapImg}/>
      </div>

      <Footer/>
    </div>
  
  );
}
