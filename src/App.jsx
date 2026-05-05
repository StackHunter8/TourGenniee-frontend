import { useState } from "react";

import "./App.css";

import Navbar from "./Components/navbar/navbar";
import Homepage from "./pages/homepage/homepage";
import Aboutus from "./pages/aboutuspage/aboutus";
import Contactus from "./pages/contactuspage/contactus";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Iternary from "./pages/iternarypage/iternary";
import Login from "./pages/loginpage/login";
import Regester from "./pages/regesterpage/regester";
import Community from "./pages/communitypage/community";
import Communityregform from "./pages/communityregestrationpage/communityregform";
import Destination from "./pages/destinationpage/destination";
import Destinationdetails from "./pages/destinationdetails/destinationdetails";
import Market from "./pages/marketpage/market";
import Hotels from "./pages/hotelspage/hotel";
import HotelDetails from "./pages/hoteldetails/hoteldetails";
import Termsandconditions from "./pages/termsandconditions/termsandconditions";
import Refund from "./pages/refundpolicy/refund";

function App() {
  return (
    <div className="app">
      {/* <Homepage/> */}
      {/* <Aboutus/> */}
      {/* <Contactus/> */}
     
      <Router>
        <Routes>
          <Route path="/" Component={Homepage} />
          <Route path="/iternary" Component={Iternary} />
          {/* <Route path="/shop" Component={Market} /> */}
          <Route path="/aboutus" Component={Aboutus} />
          <Route path="/contactus" Component={Contactus} />
          <Route path="/login" Component={Login} />
          <Route path="/regester" Component={Regester}/>
          <Route path="/community" Component={Community}/>
          <Route path="communityregester" Component={Communityregform}/>
          <Route path="/destinations" Component={Destination}/>
          <Route path="destinationdetails/:id" Component={Destinationdetails}/>
          <Route path="/market" Component={Market}/>
          <Route path="/hotels" Component={Hotels}/>
          <Route path="hoteldetails/:id" Component={HotelDetails}/>
          <Route path="/termsandconditions" Component={Termsandconditions}/>
          <Route path="/refundpolicy" Component={Refund}/>
          
        </Routes>
      </Router>

      
    </div>
  );
}

export default App;
