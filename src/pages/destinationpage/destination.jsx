import React, { useState } from 'react';
import './destination.css'
import Navbar from '../../Components/navbar/navbar';
import DestinationCard from '../../Components/usableCard/destinationCard';
import Footer from '../../Components/footer/footer';
import { useEffect } from 'react';
import axios from 'axios';
import Mapcomponent from '../../Components/mapcomponent/mapcomponent';

export default function Destination() {
     const [destinations, setDestinations] = useState([]);
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [categories, setCategories] = useState([]); // For category buttons
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const mapUrl="https://www.google.com/maps/place/Jharkhand/@22.8563036,82.7962858,6.01z/data=!4m6!3m5!1s0x398b2386df480857:0x62c5b809eee29004!8m2!3d23.6913486!4d85.2722472!16zL20vMDFjMGg2?entry=ttu&g_ep=EgoyMDI2MDMxNS4wIKXMDSoASAFQAw%3D%3D"

  useEffect(() => {
    // Fetch destinations from API
    axios
      .get("http://localhost:8080/api/destinations/getalldestination")
      .then((res) => {
        setDestinations(res.data);
        setLoading(false);

        // Extract unique categories from the data
        const uniqueCategories = [
          "All",
          ...new Set(res.data.map((d) => d.category)),
        ];
        setCategories(uniqueCategories);
        setFilteredDestinations(res.data); // initially show all
      })
      .catch((err) => {
        console.error("Error fetching destinations:", err);
        setLoading(false);
      });
  }, []);

  // Filter destinations whenever selectedCategory changes
  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredDestinations(destinations);
    } else {
      setFilteredDestinations(
        destinations.filter((d) => d.category === selectedCategory)
      );
    }
  }, [selectedCategory, destinations]);

  if (loading) return <div>Loading destinations...</div>;

  return (
    <div className='destinationpage'>
        <Navbar/>

        <section className="categories">
          {categories.map((cat) => (
            <button key={cat} className={`category-btn ${
              selectedCategory === cat ? "active" : ""
            }`} onClick={() => setSelectedCategory(cat)}>
              {cat}
              
            </button>
          ))}
        </section>
        
         <section className="destinations">
          {filteredDestinations.map((dest, index) => (
            <DestinationCard  key={dest.id}
            id={dest.id}     
      mainImageUrl={dest.mainImageUrl}
      name={dest.name}
      subtitle={dest.subtitle}
      quickFacts={dest.quickFacts} />
          ))}
        </section>

        <div className='jharkhand-map-section'>
            <h1 className='jharkhand-explore-tagline'>Interactive Jharkhand Map</h1>
            <h3 className='jharkhand-explore-answer' style={{marginBottom:"1rem"}}>Plan your route and explore nearby attractions</h3>
            <div className='map'>

            <Mapcomponent mapUrl={mapUrl} mapImg={"src/assets/jmap.png"}/>
            </div>
        </div>
        <Footer/>
    </div>
  )
}
