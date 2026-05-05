import React from 'react'
import './destinationCard.css'
import { useNavigate } from 'react-router-dom';

export default function HotelCard({id,image, name, city,price}) {
    
    const navigate = useNavigate();

     const handleClick = () => {
    navigate(`/hoteldetails/${id}`);
  };
  return (
   <div className="card">
      <div className="card-image" style={{ backgroundImage: `url(${image})` }} ></div>
      <h3>{name}</h3>
      <p>{city}</p>
      <span>{price}</span>
      <button className="destination-btn-card" onClick={handleClick}>View Details</button>
    </div>
  )
}
