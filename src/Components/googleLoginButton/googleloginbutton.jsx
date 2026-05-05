import React from "react";
import "./googleloginbutton.css";
import { signInWithPopup } from "firebase/auth";
import { FcGoogle } from "react-icons/fc";
import { auth, googleProvider } from "./../../firebase";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Googleloginbutton({ buttonText,buttonFunction }) {
  const navigate = useNavigate();

  // const handleGoogleLogin = async () => {
  //   try {
  //     const result = await signInWithPopup(auth, googleProvider);
  //     console.log(result.user);
  //     alert("Login Successful!");
  //     console.log("Login successful:", result.user);

  //     const token = await result.user.getIdToken();

  //     console.log("Firebase JWT:", token);

  //     const response = await axios.post(
  //       "http://localhost:8080/api/auth/login",
  //       {
  //         token,
  //       },
  //     );

  //     if (response.status === 200) {
  //       console.log("User exists:", response.data);
  //       navigate("/"); // redirect to homepage
  //     }
  //   } catch (error) {
  //     // 5️⃣ Handle backend errors
  //     if (error.response) {
  //       if (error.response.status === 404) {
  //         alert("User not found. Please signup first.");
  //       } else if (error.response.status === 401) {
  //         alert("Invalid token. Please login again.");
  //       } else {
  //         alert("Something went wrong. Try again.");
  //       }
  //     } else {
  //       console.error("Login error:", error);
  //       alert("Login failed. Please try again.");
  //     }
  //   }
  // };
  return (
    <div className="google-login-button">
      <button onClick={buttonFunction} className="google-button">
        <FcGoogle className="google-icon" />
        {buttonText}
      </button>
    </div>
  );
}
