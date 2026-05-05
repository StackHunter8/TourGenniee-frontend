import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, googleProvider } from "../../firebase";
import Googleloginbutton from "../../Components/googleLoginButton/googleloginbutton";
import axios from "axios";

export default function Regester() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  function handleEmail(event) {
    console.log("in signup email");
    setEmail(event.target.value);
  }

  function handlePassword(event) {
    console.log("in signup handle password");
    setPassword(event.target.value);
  }

  function handleConfirmPassword(event) {
    console.log("in sign up handle confirm password");
    setConfirmPassword(event.target.value);
  }

  async function handleSignup(e) {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Password does not match");
      return;
    }
    try {
      const newUser = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = newUser.user;
      console.log("Logged in " + user);

      // 2️⃣ Get Firebase ID token
    const token = await auth.currentUser.getIdToken();
    console.log("Firebase token:", token);

    // 3️⃣ Call backend signup API
    const response = await axios.post("http://localhost:8080/api/auth/signup", { token });

    // 4️⃣ Handle success
    if (response.status === 201) {
      console.log("User created in DB:", response.data);
      alert("Signup successful! Redirecting to homepage...");
      navigate("/"); 
    }
  } catch (error) {
      console.log(error.message);
      
      if (error.response) {
      if (error.response.status === 409) {
        alert("User already exists. Please login instead.");
      } else if (error.response.status === 401) {
        alert("Invalid session. Please login again.");
      } else {
        alert("Something went wrong. Try again.");
      }
    } else {
      console.error("Signup error:", error);
      alert("Signup failed. Please try again.");
    }
  }
  }

  async function handleGoogleSignup() {
  try {
    // 1️⃣ Sign in with Firebase Google
    const result = await signInWithPopup(auth, googleProvider);
    console.log("Firebase user:", result.user);

    // 2️⃣ Get Firebase ID token
    const token = await result.user.getIdToken();
    console.log("Firebase JWT:", token);

    // 3️⃣ Call backend signup API
    const response = await axios.post("http://localhost:8080/api/auth/signup", { token });

    // 4️⃣ Handle success
    if (response.status === 201) {
      console.log("Signup successful:", response.data);
      alert("Signup successful! Redirecting to homepage...");
      navigate("/"); // redirect to homepage after successful signup
    }
  } catch (error) {
    // 5️⃣ Handle backend errors
    if (error.response) {
      if (error.response.status === 409) {
        alert("User already exists. Please login instead.");
      } else if (error.response.status === 401) {
        alert("User already exists. Please login instead..");
      } else {
        alert("Something went wrong. Try again.");
      }
    } else {
      console.error("Signup error:", error);
      alert("Signup failed. Please try again.");
    }
  }
}

  return (
    <div className="Login-Section">
      <div className="Login-Container">
        <div className="Section-one">
          <div className="logo-img"></div>
          <h2 className="login-tagline">Discover the soul of Jharkhand!!</h2>
        </div>
        <div className="section-two">
          <h1 className="form-title">Start Your Travel Story</h1>
          <form className="form" onSubmit={(e)=>{handleSignup(e)}}>
            <h2 className="login-field-title">Enter your Email:</h2>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="inputs"
              value={email}
              onChange={(e) => {
                handleEmail(e);
              }}
            />
            <h2 className="login-field-title">Enter your password:</h2>
            <input
              type="password"
              placeholder="***********"
              className="inputs"
              value={password}
              onChange={(e) => {
                handlePassword(e);
              }}
            />
            <h2 className="login-field-title">Confirm your password:</h2>
            <input
              type="password"
              placeholder="***********"
              className="inputs"
              value={confirmPassword}
              onChange={(e) => {
                handleConfirmPassword(e);
              }}
            />
            <button type="submit" className="form-input-submit-button">
              Sign Up
            </button>
          </form>
          <Googleloginbutton buttonText={"Sign up with Google"} buttonFunction={handleGoogleSignup} />
          {/* <Googleloginbutton/> */}
          <p className="login-redirect">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
