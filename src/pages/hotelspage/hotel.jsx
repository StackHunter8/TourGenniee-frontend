import React, { useEffect, useState } from 'react';
import './hotel.css';
// import './../destinationpage/destination.css';
import Navbar from '../../Components/navbar/navbar';
import HotelCard from '../../Components/usableCard/hotelCard';
import Footer from '../../Components/footer/footer';
import axios from 'axios';

export default function Hotels() {

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/hotels/getallhotels")
      .then((res) => {
        setHotels(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching hotels:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading hotels...</div>;

  return (
    <div className="destinationpage"> {/* ✅ SAME CLASS */}
      
      <Navbar/>

      <h1 style={{margin: "1.5rem 0"}}>Explore Hotels</h1>

      <section className="hotels"> {/* ✅ SAME GRID */}
        {hotels.map((hotel) => (
          <HotelCard
            key={hotel.id}
            id={hotel.id}
            image={hotel.images?.find(img => img.type === "MAIN")?.imageUrl}
            name={hotel.name}
            city={hotel.city}
            price={hotel.pricePerDay}
          />
        ))}
      </section>

      <Footer/>
    </div>
  );
}