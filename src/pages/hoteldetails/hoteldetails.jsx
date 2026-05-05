// import React, { useEffect, useState } from 'react';

// import { useNavigate, useParams } from 'react-router-dom';
// import axios from 'axios';
// import Navbar from '../../Components/navbar/navbar';
// import Mapcomponent from '../../Components/mapcomponent/mapcomponent';
// import Footer from '../../Components/footer/footer';

// export default function HotelDetails() {

//   const { id } = useParams();
//   const [hotel, setHotel] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const navigate = useNavigate();

//   function handleAiButton(){
//     navigate('/iternary');
//   }

//   useEffect(() => {
//     axios
//       .get(`http://localhost:8080/api/hotels/${id}`)
//       .then((res) => {
//         setHotel(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching hotel details:", err);
//         setLoading(false);
//       });
//   }, [id]);

//   const handleRoadRoute = () => {
//     window.open(
//       `https://www.google.com/maps/dir/?api=1&destination=${hotel.latitude},${hotel.longitude}&travelmode=driving`,
//       "_blank"
//     );
//   };

//   if (loading) return <div>Loading hotel details...</div>;
//   if (!hotel) return <div>Hotel not found!</div>;

//   return (
//     <div className="homepage">

//       <Navbar/>

//       {/* 🔥 HERO */}
//       <div
//         className="hero-section"
//         style={{
//           backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 40%), url(${hotel.images?.[0]?.imageUrl})`,
//         }}
//       >
//         <div className="hero-text">
//           <h1 className='dest-name'>{hotel.name}</h1>
//           <p className='dest-subtitle'>{hotel.city}</p>
//         </div>
//       </div>

//       {/* 🔥 IMAGE GALLERY */}
//       <div className='gallery-section'>
//         <h2 className='image-gallary-title'>Image Gallery</h2>

//         <div className="image-gallery">
//           {hotel.images?.map((img, i) => (
//             <div
//               key={i}
//               className="gallery-item"
//               style={{ backgroundImage: `url(${img.imageUrl})` }}
//             />
//           ))}
//         </div>
//       </div>

//       {/* 🔥 OVERVIEW (MODIFIED) */}
//       <div className='overview-section'>
//         <h2 className='image-gallary-title'>Overview</h2>

//         <div className="overview">

//           <div className='overview-card'>
//             <h3 className='overview-card-title'>Description</h3>
//             <p className='overview-card-info'>{hotel.description}</p>
//           </div>

//           <div className='overview-card'>
//             <h3 className='overview-card-title'>Address</h3>
//             <p className='overview-card-info'>{hotel.address}</p>
//           </div>

//           <div className='overview-card'>
//             <h3 className='overview-card-title'>Rooms & Guests</h3>
//             <p className='overview-card-info'>
//               {hotel.rooms} Rooms • {hotel.maxGuests} Guests
//             </p>
//           </div>

//           <div className='overview-card'>
//             <h3 className='overview-card-title'>Amenities</h3>
//             <p className='overview-card-info'>{hotel.amenities}</p>
//           </div>

//         </div>
//       </div>

//       {/* 🔥 AI BUTTON */}
//       <div className="bottom-button">
//         <button className='form-submit-button' onClick={handleAiButton}>
//           Plan My Trip with AI
//         </button>
//       </div>

//       {/* 🔥 MAP SECTION */}
//       <div className='destination-details-map'>
//         <h1 className='jharkhand-explore-tagline'>Find your route here!!</h1>

//         <div className='destination-details-map-navigation-section'>
//           <button 
//             className='destination-details-map-navigation-section-button' 
//             onClick={handleRoadRoute}
//           >
//             By Road
//           </button>
//         </div>

//         {/* YOU WILL PASS YOUR OWN IMAGE */}
//         <Mapcomponent 
//           mapUrl={hotel.googleMapsUrl} 
//           mapImg={"src/assets/hotelMap.png"} 
//         />
//       </div>

//       <Footer/>
//     </div>
//   );
// }

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../Components/navbar/navbar';
import Mapcomponent from '../../Components/mapcomponent/mapcomponent';
import Footer from '../../Components/footer/footer';

export default function HotelDetails() {

  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  function handleAiButton() {
    navigate('/iternary');
  }

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/hotels/gethotel/${id}`) // ✅ FIXED API
      .then((res) => {
        setHotel(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching hotel details:", err);
        setLoading(false);
      });
  }, [id]);

  // ✅ SAFE MAP HANDLER
  const handleRoadRoute = () => {
    if (hotel?.googleMapsUrl) {
      window.open(hotel.googleMapsUrl, "_blank");
    }
  };

  if (loading) return <div>Loading hotel details...</div>;
  if (!hotel) return <div>Hotel not found!</div>;

  return (
    <div className="homepage">

      <Navbar />

      {/* 🔥 HERO */}
      <div
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 40%), url(${hotel.images?.[0]?.imageUrl || "/default-hotel.jpg"})`,
        }}
      >
        <div className="hero-text">
          <h1 className='dest-name'>{hotel.name}</h1>
          <p className='dest-subtitle'>{hotel.city}</p>
        </div>
      </div>

      {/* 🔥 IMAGE GALLERY */}
      <div className='gallery-section'>
        <h2 className='image-gallary-title'>Image Gallery</h2>

        <div className="image-gallery">
          {hotel.images && hotel.images.length > 0 ? (
            hotel.images.map((img, i) => (
              <div
                key={i}
                className="gallery-item"
                style={{ backgroundImage: `url(${img.imageUrl})` }}
              />
            ))
          ) : (
            <p>No images available</p>
          )}
        </div>
      </div>

      {/* 🔥 OVERVIEW */}
      <div className='overview-section'>
        <h2 className='image-gallary-title'>Overview</h2>

        <div className="overview">

          <div className='overview-card'>
            <h3 className='overview-card-title'>Description</h3>
            <p className='overview-card-info'>
              {hotel.description || "No description available"}
            </p>
          </div>

          <div className='overview-card'>
            <h3 className='overview-card-title'>Address</h3>
            <p className='overview-card-info'>
              {hotel.address || "Address not available"}
            </p>
          </div>

          <div className='overview-card'>
            <h3 className='overview-card-title'>Rooms & Guests</h3>
            <p className='overview-card-info'>
              {hotel.rooms || "N/A"} Rooms • {hotel.maxGuests || "N/A"} Guests
            </p>
          </div>

          <div className='overview-card'>
            <h3 className='overview-card-title'>Amenities</h3>
            <p className='overview-card-info'>
              {hotel.amenities || "No amenities listed"}
            </p>
          </div>

          <div className='overview-card'>
            <h3 className='overview-card-title'>Price per Night</h3>
            <p className='overview-card-info'>
              {hotel.price || "Price not available"}
            </p>
          </div>

          <div className='overview-card'>
            <h3 className='overview-card-title'>Contact Hotel Owner</h3>
            <p className='overview-card-info'>
              {hotel.contact || "Contact not available"}
            </p>
          </div>

        </div>
      </div>

      {/* 🔥 AI BUTTON */}
      <div className="bottom-button">
        <button className='form-submit-button' onClick={handleAiButton}>
          Plan My Trip with AI
        </button>
      </div>

      {/* 🔥 MAP */}
      <div className='hotel-details-map'>
        <h1 className='jharkhand-explore-tagline' style={{fontSize: "1.5rem",textAlign:"start"}}>Find your route here!!</h1>

        <div className='destination-details-map-navigation-section'>
          <button
            className='destination-details-map-navigation-section-button'
            onClick={handleRoadRoute}
          >
            Open in Maps
          </button>
        </div>

        {/* <Mapcomponent
          mapUrl={hotel.googleMapsUrl}
          mapImg={"src/assets/jmap.png"}
        /> */}
      </div>

      <Footer />
    </div>
  );
}