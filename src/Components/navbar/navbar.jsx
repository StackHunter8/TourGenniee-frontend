import React, { useEffect, useState } from "react";
import "./navbar.css";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { log } from "firebase/firestore/pipelines";
export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  console.log(user?.photoURL);
  
  function handleLogin() {
    console.log("in handle login");

    navigate("/login");
  }

  function handleSignup() {
    console.log("in handle login");

    navigate("/regester");
  }

  async function handleLogout() {
    console.log("in handle logout");

    await signOut(auth);
     navigate("/");
  }

  useEffect(() => {
    console.log("useeffect of navbar called");

    onAuthStateChanged(auth, (currentuser) => {
      setUser(currentuser);
    });
  }, []);

  return (
    <>
      <nav className="navbar">
        <img
          src="https://res.cloudinary.com/dmvgxp742/image/upload/v1777473592/tour_gennie_logo_m3im8h.png"
          alt="Jharkhand tourism"
          className="tourgennie-logo"
        />
        <ul className="navbar-contents">
          <li>
            <Link to="/">Home</Link>{" "}
          </li>
          <li>
            <Link to="/iternary">Plan Your trip</Link>
          </li>
          <li>
            <Link to="/destinations">Destinations</Link>
          </li>
           <li>
            <Link to="/hotels">Hotels</Link>
          </li>
          <li>
            <Link to="/market">Shop</Link>
          </li>
          <li>
            <Link to="/aboutus">About Us</Link>
          </li>
          
           <li>
            <Link to="/community">Join Us</Link>
          </li>
        </ul>
        <div className="search-section">
          <FaSearch className="text-xl" />
          <input placeholder="search" className="search-bar"></input>
        </div>
        <div className="signin-up-section">
          {user ? (
            <>
              <button className="Sign-button" style={{backgroundColor:"red"}} onClick={handleLogout}>
                Logout
              </button>
              {user && user.photoURL ? (
                
                <img src={user.photoURL} className="profile-img" />
              ) : (
                <FaUserCircle size={28} />
              )}
            </>
          ) : (
            <>
              <button className="Sign-button" onClick={handleLogin}>
                Sign in
              </button>
              <button className="Sign-button" onClick={handleSignup}>Sign up</button>
            </>
          )}
        </div>
      </nav>
    </>
  );
}
