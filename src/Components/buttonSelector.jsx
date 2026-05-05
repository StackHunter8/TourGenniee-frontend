// import React, { useState } from "react";
// import axios from "axios";

// const ButtonSelector = ({setSelected}) => {
//   // const [selected, setSelected] = useState([]);

//   const options = [
//     "Nature",
//     "Adventure",
//     "Culture",
//     "Food",
//     "Wildlife",
//     "Religious",
//     "Waterfalls"
//   ];

//   const handleSelect = (value) => {
//     setSelected((prev) =>
//       prev.includes(value)
//         ? prev.filter((item) => item !== value)
//         : [...prev, value]
//     );
//   };

//   // const sendToApi = async () => {
//   //   try {
//   //     const res = await axios.post("YOUR_API_ENDPOINT", {
//   //       interests: selected,
//   //     });

//   //     console.log("API Response:", res.data);
//   //     alert("Sent Successfully!");
//   //   } catch (err) {
//   //     console.error(err);
//   //     alert("API Error");
//   //   }
//   // };

//   return (
//     <div style={{ padding: "20px" }}>

//       <h2>Select Your Interests</h2>

//       {/* Button List */}
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
//         {options.map((item) => (
//           <button
//             key={item}
//             onClick={() => handleSelect(item)}
//             style={{
//               padding: "10px 15px",
//               borderRadius: "8px",
//               border: "1px solid #333",
//               cursor: "pointer",
//               background: selected.includes(item) ? "#007bff" : "white",
//               color: selected.includes(item) ? "white" : "black",
//               transition: "0.3s",
//             }}
//           >
//             {item}
//           </button>
//         ))}
//       </div>

//       {/* <p style={{ marginTop: "15px" }}>
//         Selected: <strong>{selected.join(", ")}</strong>
//       </p> */}

//       <button
//         onClick={sendToApi}
//         style={{
//           marginTop: "15px",
//           padding: "10px 20px",
//           background: "#2f4f4f",
//           color: "white",
//           borderRadius: "8px",
//           width:"100%"
//         }}
//       >
//         Generate Plan
//       </button>
//     </div>
//   );
// };

// export default ButtonSelector;


import React from "react";

const ButtonSelector = ({ selected, setSelected }) => {
  const options = [
    "Nature",
    "Waterfalls",
    "Hill Stations",
    
    "Wildlife",
    "Religious",
    "Heritage"
  ];

  const handleSelect = (value) => {
    setSelected((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  return (
    <div style={{ display:"flex",flexDirection:"column" }}>
      <h2 style={{marginBottom:"0.5rem"}}>Select Your Interests</h2>

      {/* Button List */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {options.map((item) => (
          <button
            key={item}
            onClick={() => handleSelect(item)}
            style={{
              padding: "10px 15px",
              borderRadius: "8px",
              border: "1px solid #333",
              cursor: "pointer",
              fontFamily: "'Montserrat', sans-serif",
              background: selected.includes(item) ? "#28a745" : "white",
              color: selected.includes(item) ? "white" : "black",
              transition: "0.3s",
            }}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ButtonSelector;
