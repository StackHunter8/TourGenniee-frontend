

// import React, { useState } from "react";
// import "./comunityregform.css";
// import Navbar from "../../Components/navbar/navbar";
// import Footer from "../../Components/footer/footer";
// import { getAuth } from "firebase/auth";
// import axios from "axios";

// export default function Communityregform() {

//   const [type, setType] = useState("article");

//   // ✅ Separate states
//   const [articleImage, setArticleImage] = useState(null);
//   const [hotelMainImages, setHotelMainImages] = useState([]);
//   const [roomImages, setRoomImages] = useState([]);
//   const [mapImage,setMapImage] = useState(null);

//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//     city: "",
//     price: "",
//     address: "",
//     googleMap: "",
//     rooms: "",
//     guests: "",
//     amenities: "",
//     contact:"",
//     category: "",
//     material: "",
//     handmade: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   // ✅ Image handlers
//   const handleArticleImage = (e) => {
//     setArticleImage(e.target.files[0]);
//   };

//   const handleHotelMainImages = (e) => {
//     setHotelMainImages(Array.from(e.target.files));
//   };

//   const handleRoomImages = (e) => {
//     setRoomImages(Array.from(e.target.files));
//   };

//    const handleMapImage = (e) => {
//     setMapImages(Array.from(e.target.files[0]));
//   };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();

//   //   try {
//   //     const auth = getAuth();
//   //     const user = auth.currentUser;

//   //     if (!user) {
//   //       alert("Please login first!");
//   //       return;
//   //     }

//   //     const token = await user.getIdToken();
//   //     const data = new FormData();

//   //     // JSON
//   //     const jsonBlob = new Blob([JSON.stringify({ ...formData, type })], {
//   //       type: "application/json",
//   //     });
//   //     data.append("data", jsonBlob);

//   //     // ✅ Append images properly
//   //     if (type === "article" && articleImage) {
//   //       data.append("articleImage", articleImage);
//   //     }

//   //     if (type === "hotel") {
//   //       hotelMainImages.forEach((img) =>
//   //         data.append("mainImages", img)
//   //       );

//   //       roomImages.forEach((img) =>
//   //         data.append("roomImages", img)
//   //       );
//   //     }

//   //     await axios.post(
//   //       "http://localhost:8080/api/community/addVendor",
//   //       data,
//   //       {
//   //         headers: {
//   //           Authorization: `Bearer ${token}`,
//   //           "Content-Type": "multipart/form-data",
//   //         },
//   //       }
//   //     );

//   //     alert("Registration successful!");

//   //     // reset
//   //     setFormData({
//   //       name: "",
//   //       description: "",
//   //       city: "",
//   //       price: "",
//   //       address: "",
//   //       contactDetails:"",
//   //       googleMap: "",
//   //       rooms: "",
//   //       guests: "",
//   //       amenities: "",
//   //       category: "",
//   //       material: "",
//   //       handmade: "",
//   //     });

//   //     setArticleImage(null);
//   //     setHotelMainImages([]);
//   //     setRoomImages([]);

//   //   } catch (error) {
//   //     console.error(error);
//   //     alert("Registration failed!");
//   //   }
//   // };

//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const auth = getAuth();
//     const user = auth.currentUser;

//     if (!user) {
//       alert("Please login first!");
//       return;
//     }

//     const token = await user.getIdToken();
//     const data = new FormData();

//     // JSON body
//     const jsonBlob = new Blob(
//       [JSON.stringify(formData)],
//       { type: "application/json" }
//     );
//     data.append("data", jsonBlob);

//     let url = "";

//     // 🔥 DIFFERENT API BASED ON TYPE
//     if (type === "article") {
//       url = "http://localhost:8080/api/community/addVendor";

//       if (articleImage) {
//         data.append("image", articleImage); // match backend name
//       }

//     } else if (type === "hotel") {
//       url = "http://localhost:8080/api/hotels/addhotel";

//       hotelMainImages.forEach((img) => {
//         data.append("mainImages", img);
//       });

//       roomImages.forEach((img) => {
//         data.append("roomImages", img);
//       });
//     }

//     await axios.post(url, data, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "multipart/form-data",
//       },
//     });

//     alert("Registration successful!");

//   } catch (error) {
//     console.error(error);
//     alert("Registration failed!");
//   }
// };

//   return (
//     <div className="community-reg-form">
//       <Navbar />

//       <div className="form-container">

//         {/* Toggle */}
//         <div className="toggle">
//           <button
//             type="button"
//             className={type === "article" ? "active" : ""}
//             onClick={() => setType("article")}
//           >
//             Article Vendor
//           </button>

//           <button
//             type="button"
//             className={type === "hotel" ? "active" : ""}
//             onClick={() => setType("hotel")}
//           >
//             Hotel / Home Stay
//           </button>
//         </div>

//         <h3>Registration Details</h3>

//         <form onSubmit={handleSubmit}>

//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder={type === "article" ? "Article Name" : "Hotel Name"}
//           />

//           <textarea
//             name="description"
//             value={formData.description}
//             onChange={handleChange}
//             placeholder="Short Description"
//           />

//           <div className="row">
//             <input
//               type="text"
//               name="city"
//               value={formData.city}
//               onChange={handleChange}
//               placeholder="City"
//             />

//             <input
//               type="number"
//               name="price"
//               value={formData.price}
//               onChange={handleChange}
//               placeholder={type === "article" ? "Cost" : "Price per day"}
//             />
//           </div>

//           <input
//             type="text"
//             name="address"
//             value={formData.address}
//             onChange={handleChange}
//             placeholder="Full Address"
//           />
//            <input
//               type="text"
//               name="contactDetails"
//               value={formData.contactDetails}
//               onChange={handleChange}
//               placeholder="Contact Details"
//             />

//           <input
//             type="text"
//             name="googleMap"
//             value={formData.googleMap}
//             onChange={handleChange}
//             placeholder="Google Maps URL"
//           />

//           {/* HOTEL FIELDS */}
//           {type === "hotel" && (
//             <>
//               <div className="row">
//                 <input
//                   type="number"
//                   name="rooms"
//                   value={formData.rooms}
//                   onChange={handleChange}
//                   placeholder="Rooms"
//                 />
//                 <input
//                   type="number"
//                   name="guests"
//                   value={formData.guests}
//                   onChange={handleChange}
//                   placeholder="Guests"
//                 />
//               </div>

//               <input
//                 type="text"
//                 name="amenities"
//                 value={formData.amenities}
//                 onChange={handleChange}
//                 placeholder="Amenities"
//               />
//             </>
//           )}

//           {/* ARTICLE FIELDS */}
//           {type === "article" && (
//             <>
//               <input
//                 type="text"
//                 name="category"
//                 value={formData.category}
//                 onChange={handleChange}
//                 placeholder="Category"
//               />

//               <input
//                 type="text"
//                 name="material"
//                 value={formData.material}
//                 onChange={handleChange}
//                 placeholder="Material"
//               />
//             </>
//           )}

//           {/* IMAGE SECTIONS */}

//           {type === "article" && (
//             <>
//               <h4>Article Image</h4>
//               <input type="file" onChange={handleArticleImage} />

//               {articleImage && (
//                 <div className="image-preview">
//                   <img src={URL.createObjectURL(articleImage)} />
//                 </div>
//               )}
//             </>
//           )}

//           {type === "hotel" && (
//             <>
//               <h4>Hotel Images</h4>
//               <input type="file" multiple onChange={handleHotelMainImages} />

//               <div className="image-preview">
//                 {hotelMainImages.map((img, i) => (
//                   <img key={i} src={URL.createObjectURL(img)} />
//                 ))}
//               </div>

//               <h4>Room Images</h4>
//               <input type="file" multiple onChange={handleRoomImages} />

//               <div className="image-preview">
//                 {roomImages.map((img, i) => (
//                   <img key={i} src={URL.createObjectURL(img)} />
//                 ))}
//               </div>
//             </>
//           )}

//           <button className="submit-btn">Register Now →</button>
//         </form>
//       </div>

//       <Footer />
//     </div>
//   );
// }

import React, { useState } from "react";
import "./comunityregform.css";
import Navbar from "../../Components/navbar/navbar";
import Footer from "../../Components/footer/footer";
import { getAuth } from "firebase/auth";
import axios from "axios";

export default function Communityregform() {

  const [type, setType] = useState("article");

  // ✅ Image states
  const [articleImage, setArticleImage] = useState(null);
  const [hotelMainImages, setHotelMainImages] = useState([]);
  const [roomImages, setRoomImages] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    city: "",
    price: "",
    address: "",
    googleMap: "",
    rooms: "",
    guests: "",
    amenities: "",
    contactDetails: "", // ✅ fixed
    category: "",
    material: "",
    handmade: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Image handlers
  const handleArticleImage = (e) => {
    setArticleImage(e.target.files[0]);
  };

  const handleHotelMainImages = (e) => {
    setHotelMainImages(Array.from(e.target.files));
  };

  const handleRoomImages = (e) => {
    setRoomImages(Array.from(e.target.files));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   try {
  //     const auth = getAuth();
  //     const user = auth.currentUser;

  //     if (!user) {
  //       alert("Please login first!");
  //       return;
  //     }

  //     const token = await user.getIdToken();
  //     const data = new FormData();

  //     // ✅ send JSON as STRING (not Blob)
  //     data.append("data", JSON.stringify({ ...formData, type }));

  //     // ✅ IMPORTANT: backend expects "images"
  //     if (type === "article" && articleImage) {
  //       data.append("images", articleImage);
  //     }

  //     if (type === "hotel") {
  //       hotelMainImages.forEach((img) => {
  //         data.append("images", img);
  //       });

  //       roomImages.forEach((img) => {
  //         data.append("images", img);
  //       });
  //     }

  //     // ✅ DEBUG (optional)
  //     for (let pair of data.entries()) {
  //       console.log(pair[0], pair[1]);
  //     }

  //     await axios.post(
  //       "http://localhost:8080/api/community/addVendor",
  //       data,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //           "Content-Type": "multipart/form-data",
  //         },
  //       }
  //     );

  //     alert("Registration successful!");

  //     // ✅ reset
  //     setFormData({
  //       name: "",
  //       description: "",
  //       city: "",
  //       price: "",
  //       address: "",
  //       googleMap: "",
  //       rooms: "",
  //       guests: "",
  //       amenities: "",
  //       contactDetails: "",
  //       category: "",
  //       material: "",
  //       handmade: "",
  //     });

  //     setArticleImage(null);
  //     setHotelMainImages([]);
  //     setRoomImages([]);

  //   } catch (error) {
  //     console.error("FULL ERROR:", error.response || error);
  //     alert("Registration failed! Check console.");
  //   }

//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const auth = getAuth();
//     const user = auth.currentUser;

//     if (!user) {
//       alert("Please login first!");
//       return;
//     }

//     const token = await user.getIdToken();
//     const data = new FormData();

//     // ✅ FIXED FIELD MAPPING
//     const payload = {
//       articleName: formData.name,        // 🔥 FIX
//       description: formData.description,
//       city: formData.city,
//       price: formData.price,
//       address: formData.address,
//       mapUrl: formData.googleMap,        // 🔥 FIX
//       rooms: formData.rooms,
//       guests: formData.guests,
//       amenities: formData.amenities,
//       contactDetails: formData.contactDetails, // 🔥 FIX
//       category: formData.category,
//       material: formData.material,
//       handmade: formData.handmade,
      
//     };

//     const jsonBlob = new Blob(
//       [JSON.stringify(payload)],
//       { type: "application/json" }
//     );

//     data.append("data", jsonBlob);

//     // ✅ IMPORTANT: backend expects "images"
//     if (type === "article") {
//       if (articleImage) {
//         data.append("images", articleImage); // 🔥 FIX
//       }
//     } else if (type === "hotel") {
//       hotelMainImages.forEach((img) => {
//         data.append("images", img); // 🔥 FIX
//       });

//       roomImages.forEach((img) => {
//         data.append("images", img); // 🔥 FIX
//       });
//     }

//     await axios.post(
//       "http://localhost:8080/api/community/addVendor",
//       data,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "multipart/form-data",
//         },
//       }
//     );

//     alert("Registration successful!");
    
//       // ✅ reset
//       setFormData({
//         name: "",
//         description: "",
//         city: "",
//         price: "",
//         address: "",
//         googleMap: "",
//         rooms: "",
//         guests: "",
//         amenities: "",
//         contactDetails: "",
//         category: "",
//         material: "",
//         handmade: "",
//       });

//       setArticleImage(null);
//       setHotelMainImages([]);
//       setRoomImages([]);

//   } catch (error) {
//     console.error("FULL ERROR:", error.response || error);
//     alert("Registration failed!");
//   }
// };
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first!");
      return;
    }

    const token = await user.getIdToken();
    const data = new FormData();

    // =========================
    // ARTICLE FLOW
    // =========================
    if (type === "article") {

      const payload = {
        articleName: formData.name,
        description: formData.description,
        city: formData.city,
        price: formData.price,
        address: formData.address,
        mapUrl: formData.googleMap,
        contactDetails: formData.contactDetails,
        category: formData.category,
        material: formData.material,
        handmade: formData.handmade,
      };

      const jsonBlob = new Blob(
        [JSON.stringify(payload)],
        { type: "application/json" }
      );

      data.append("data", jsonBlob);

      if (articleImage) {
        data.append("images", articleImage);
      }

      await axios.post(
        "http://localhost:8080/api/community/addVendor",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
    }

    // =========================
    // HOTEL FLOW
    // =========================
    else if (type === "hotel") {

      const payload = {
        name: formData.name,
        description: formData.description,
        city: formData.city,
        price: formData.price,
        address: formData.address,
        googleMapsUrl: formData.googleMap,
        rooms: formData.rooms,
        guests: formData.guests,
        amenities: formData.amenities,
        contactDetails: formData.contactDetails,
      };

      const jsonBlob = new Blob(
        [JSON.stringify(payload)],
        { type: "application/json" }
      );

      data.append("hotel", jsonBlob);

      hotelMainImages.forEach((img) => {
        data.append("mainImages", img);
      });

      roomImages.forEach((img) => {
        data.append("roomImages", img);
      });

      await axios.post(
        "http://localhost:8080/api/hotels/addhotel",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
    }

    alert("Registration successful!");

    // reset
    setFormData({
      name: "",
      description: "",
      city: "",
      price: "",
      address: "",
      googleMap: "",
      rooms: "",
      guests: "",
      amenities: "",
      contactDetails: "",
      category: "",
      material: "",
      handmade: "",
    });

    setArticleImage(null);
    setHotelMainImages([]);
    setRoomImages([]);

  } catch (error) {
    console.error("FULL ERROR:", error.response || error);
    alert("Registration failed!");
  }
};
 

  return (
    <div className="community-reg-form">
      <Navbar />

      <div className="form-container">

        {/* Toggle */}
        <div className="toggle">
          <button
            type="button"
            className={type === "article" ? "active" : ""}
            onClick={() => setType("article")}
          >
            Article Vendor
          </button>

          <button
            type="button"
            className={type === "hotel" ? "active" : ""}
            onClick={() => setType("hotel")}
          >
            Hotel / Home Stay
          </button>
        </div>

        <h3>Registration Details</h3>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={type === "article" ? "Article Name" : "Hotel Name"}
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Short Description"
          />

          <div className="row">
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
            />

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder={type === "article" ? "Cost" : "Price per day"}
            />
          </div>

          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Full Address"
          />

          <input
            type="text"
            name="contactDetails"
            value={formData.contactDetails}
            onChange={handleChange}
            placeholder="Contact Details"
          />

          <input
            type="text"
            name="googleMap"
            value={formData.googleMap}
            onChange={handleChange}
            placeholder="Google Maps URL"
          />

          {/* HOTEL */}
          {type === "hotel" && (
            <>
              <div className="row">
                <input
                  type="number"
                  name="rooms"
                  value={formData.rooms}
                  onChange={handleChange}
                  placeholder="Rooms"
                />
                <input
                  type="number"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  placeholder="Guests"
                />
              </div>

              <input
                type="text"
                name="amenities"
                value={formData.amenities}
                onChange={handleChange}
                placeholder="Amenities"
              />
            </>
          )}

          {/* ARTICLE */}
          {type === "article" && (
            <>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="Category"
              />

              <input
                type="text"
                name="material"
                value={formData.material}
                onChange={handleChange}
                placeholder="Material"
              />
            </>
          )}

          {/* IMAGES */}
          {type === "article" && (
            <>
              <h4>Article Image</h4>
              <input type="file" onChange={handleArticleImage} />

              {articleImage && (
                <div className="image-preview">
                  <img src={URL.createObjectURL(articleImage)} alt="" />
                </div>
              )}
            </>
          )}

          {type === "hotel" && (
            <>
              <h4>Hotel Images</h4>
              <input type="file" multiple onChange={handleHotelMainImages} />

              <div className="image-preview">
                {hotelMainImages.map((img, i) => (
                  <img key={i} src={URL.createObjectURL(img)} alt="" />
                ))}
              </div>

              <h4>Room Images</h4>
              <input type="file" multiple onChange={handleRoomImages} />

              <div className="image-preview">
                {roomImages.map((img, i) => (
                  <img key={i} src={URL.createObjectURL(img)} alt="" />
                ))}
              </div>
            </>
          )}

          <button type="submit" className="submit-btn">Register Now →</button>
        </form>
      </div>

      <Footer />
    </div>
  );
}