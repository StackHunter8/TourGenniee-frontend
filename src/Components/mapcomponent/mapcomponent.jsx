import React from "react";
import "./mapcomponent.css";

export default function Mapcomponent({mapUrl,mapImg }) {
  
  return (
    <a href= {mapUrl} target="_blank" rel="noopener noreferrer">
      <img src={mapImg} alt="map" className="map-img" />
    </a>
  );
}
