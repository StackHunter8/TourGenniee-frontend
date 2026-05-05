import React from 'react'
import './destinationCard.css'
import { useNavigate } from 'react-router-dom';

export default function DestinationCard({id,mainImageUrl, name, subtitle, quickFacts}) {
    
    const navigate = useNavigate();

     const handleClick = () => {
    navigate(`/destinationdetails/${id}`);
  };
  return (
   <div className="card">
      <div className="card-image" style={{ backgroundImage: `url(${mainImageUrl})` }} ></div>
      <h3>{name}</h3>
      <p>{subtitle}</p>
      <span>{quickFacts}</span>
      <button className="destination-btn-card" onClick={handleClick}>View Details</button>
    </div>
  )
}
