import React, { useState } from "react";
import Navbar from "../../Components/navbar/navbar";
import Footer from "../../Components/footer/footer";
import "./iternaary.css";
import Chatbot from "../../Components/chatbot/chatbot";
import ButtonSelector from "../../Components/buttonSelector";
import axios from "axios";

export default function Iternary() {
  const [budget, setBudget] = useState("");
  const [destination, setDestination] = useState("");
  const [noOfDays, setDays] = useState(0);
  const [groupSize, setGroupSize] = useState(0);
  const [selected, setSelected] = useState([]);
  //plan render
  const [itineraryData, setItineraryData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setBudget(e.target.value);
  };

  function handleDestination(event) {
    setDestination(event.target.value);
  }

  function handleDays(event) {
    setDays(event.target.value);
  }

  function handleGroupSize(event) {
    setGroupSize(event.target.value);
  }

  // api calling
  const handleSubmit = async () => {
    console.log("in handle submit");
    if (!destination) {
      alert("Please select a starting location");
      return;
    }

    if (!noOfDays || noOfDays <= 0) {
      alert("Please enter valid number of days");
      return;
    }

    if (!groupSize || groupSize <= 0) {
      alert("Please enter valid group size");
      return;
    }

    if (!budget) {
      alert("Please select a budget");
      return;
    }

    if (selected.length === 0) {
      alert("Please select at least one interest");
      return;
    }
    try {
      setLoading(true);
      // const payload = {
      //   // destination,
      //   // noOfDays,
      //   // groupSize,
      //   // budget,
      //   // interests: selected,

      //   destination: destination, // matches backend
      //   days: Number(noOfDays), // matches backend
      //   people:Number(groupSize) , // matches backend
      //   budget: budget, // matches backend
      //   // interests: selected,
      //   interests: selected.join(",")
      // };

      const payload = {
        startingLocation: destination,
        days: Number(noOfDays),
        groupSize: Number(groupSize),
        budget: budget.toUpperCase(),
        interests: selected,
      };

      console.log("Payload:", payload);

      const res = await axios.post(
        "http://localhost:8080/api/itinerary/generate",
        payload,
      );

      console.log("API Response:", res.data);

      setItineraryData(res.data); // Save API response here
      setLoading(false);
    } catch (err) {
      console.error("API Error:", err);
      setLoading(false);
    }
  };

  return (
    <div className="iternary-planning-section">
      <Navbar />
      <div className="iternary-planner">
        <h1 className="iternary-planner-title">
          AI Itinerary Planner for Jharkhand
        </h1>
        <h2 className="iternary-planner-subtitle">
          Craft your perfect journey with out intelligent assistent
        </h2>
        <div className="iternary-inputs">
          <div className="iternary-input-section-one">
            <div className="inner-div-section-one">
              <h2 className="iternary-input-title">Enter the Destination</h2>
              {/* <input
                type="text"
                placeholder="Enter your Destination"
                className="iternary-input"
                value={destination}
                onChange={(e) => {
                  handleDestination(e);
                }}
              /> */}

              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="iternary-input"
              >
                <option value="">Select Starting Location</option>
                <option value="Ranchi">Ranchi</option>
                <option value="Jamshedpur">Jamshedpur</option>
                <option value="Dhanbad">Dhanbad</option>
                <option value="Deoghar">Deoghar</option>
                <option value="Hazaribagh">Hazaribagh</option>
              </select>
            </div>
            <div>
              <h2 className="iternary-input-title">Enter No of days</h2>
              <input
                type="number"
                placeholder="Enter No.of Days"
                className="iternary-input"
                value={noOfDays}
                onChange={(e) => {
                  handleDays(e);
                }}
              />
            </div>
          </div>

          <div className="iternary-input-section-one">
            <div className="inner-div-section-one">
              <h2 className="iternary-input-title">Enter Group Size</h2>
              <input
                type="number"
                placeholder="Enter No of people"
                className="iternary-input"
                value={groupSize}
                onChange={(e) => {
                  handleGroupSize(e);
                }}
              />
            </div>
            <div className="inner-div-section-one">
              <h2 className="iternary-input-title">
                Select the range of your Budget
              </h2>
              <select
                value={budget}
                onChange={handleChange}
                className="iternary-budget"
              >
                <option value="">Choose Budget</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <ButtonSelector selected={selected} setSelected={setSelected} />
          {/* <button className="submit-button" onClick={handleSubmit}>
            Generate Plan
          </button> */}
          <button
            className="submit-button"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Generating..." : "Generate Plan"}
          </button>

          {/* //conditional card */}
          {loading && <h2>Loading itinerary...</h2>}

          {/* {itineraryData && (
            <div className="itinerary-container">
              <h2>Your Trip Plan: {itineraryData.destination}</h2>

              {itineraryData.itinerary.map((dayObj) => (
                <div key={dayObj.day} className="day-section">
                  <h3>
                    Day {dayObj.day}: {dayObj.title}
                  </h3>

                  <div className="activity-cards">
                    {dayObj.activities.map((activity, index) => (
                      <div key={index} className="activity-card">
                        <h4>{activity.place}</h4>

                        <p>{activity.description}</p>

                        <p>
                          <strong>Cost:</strong> ₹{activity.cost}
                        </p>

                        <p>
                          <strong>Time:</strong> {activity.time}
                        </p>

                        <p>
                          <strong>Nearby Hotels:</strong>
                        </p>
                        <ul>
                          {activity.nearby_hotels.map((hotel, i) => (
                            <li key={i}>{hotel}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )} */}

          {itineraryData && (
            <div className="itinerary-container">
              <h2
                style={{
                  fontSize: "1.5rem",
                  textAlign: "center",
                  color: " #2f4f4f",
                  fontWeight: "700",
                }}
              >
                Your Trip Plan: {itineraryData.destination}
              </h2>

              {itineraryData.itinerary.map((dayObj) => (
                <div key={dayObj.day} className="day-section">
                  <h3>Day {dayObj.day}</h3>

                  <div className="activity-cards">
                    {dayObj.activities.map((activity, index) => (
                      // <div key={index} className="activity-card">
                      //   <h4>{activity.place}</h4>

                      //   <p>{activity.description}</p>

                      //   <p>
                      //     <strong>Cost:</strong> ₹{activity.cost}
                      //   </p>

                      //   <p>
                      //     <strong>Time:</strong> {activity.time}
                      //   </p>

                      //   {/* {activity.nearby_hotels.length > 0 && (
                      //     <>
                      //       <p>
                      //         <strong>Nearby Hotels:</strong>
                      //       </p>
                      //       <ul>
                      //         {activity.nearby_hotels.map((hotel, i) => (
                      //           <li key={i}>{hotel}</li>
                      //         ))}
                      //       </ul>
                      //     </>
                      //   )} */}
                      // </div>
                      <div className="activity-card">
                        <div className="card-header">
                          <h4>📍 {activity.place}</h4>
                          <span className="time">⏱ {activity.time}</span>
                        </div>

                        <p className="desc">{activity.description}</p>

                        <div className="card-footer">
                          <span className="cost">💰 ₹{activity.cost}</span>
                        </div>

                        {/* {activity.nearbyHotels?.length > 0 && (
    <div className="hotel-section">
      <p>🏨 Nearby Hotels:</p>
      <ul>
        {activity.nearbyHotels.map((hotel, i) => (
          <li key={i}>• {hotel}</li>
        ))}
      </ul>
    </div>
  )} */}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Chatbot />
      <Footer />
    </div>
  );
}
