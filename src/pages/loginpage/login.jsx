import React, { useState } from "react";
import "./login.css";
import Googleloginbutton from "../../Components/googleLoginButton/googleloginbutton";

import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../firebase";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  function handleEmail(event) {
    console.log("in handleEmail");

    setEmail(event.target.value);
  }

  function handlePassword(event){
    console.log("In handlePassword");
    setPassword(event.target.value);
    
  }


  async function handleLogin(e){
    e.preventDefault();
    console.log("In handle login");
    

    try{
        const userCredentials = await signInWithEmailAndPassword(auth,email,password);
        const user = userCredentials.user;
        console.log("Login succeessfull"+ user);
         const token = await auth.currentUser.getIdToken();
         console.log("token :"+token);

         const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        {
          token,
        },
      );

      if (response.status === 200) {
        console.log("User exists:", response.data);
        navigate("/"); // redirect to homepage
      }
         
      

        
    }catch(error){
        if (error.response) {
        if (error.response.status === 404) {
          alert("User not found. Please signup first.");
        } else if (error.response.status === 401) {
          alert("session expired . Please login again.");
        } else {
          alert("Something went wrong. Try again.");
        }
      } else {
        console.error("Login error:", error);
        alert("Login failed. Please try again.");
      }
    }
  }

async function handleGoogleLogin() {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log(result.user);
      alert("Login Successful!");
      console.log("Login successful:", result.user);

      const token = await result.user.getIdToken();

      console.log("Firebase JWT:", token);

      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        {
          token,
        },
      );

      if (response.status === 200) {
        console.log("User exists:", response.data);
        navigate("/"); // redirect to homepage
      }
    } catch (error) {
      // 5️⃣ Handle backend errors
      if (error.response) {
        if (error.response.status === 404) {
          alert("User not found. Please signup first.");
        } else if (error.response.status === 401) {
          alert("session expired . Please login again.");
        } else {
          alert("Something went wrong. Try again.");
        }
      } else {
        console.error("Login error:", error);
        alert("Login failed. Please try again.");
      }
    }
};


  return (
    <div className="Login-Section">
      <div className="Login-Container">
        <div className="Section-one">
          <div className="logo-img"></div>
          <h2 className="login-tagline">Discover the soul of Jharkhand!!</h2>
        </div>
        <div className="section-two">
          <h1 className="form-title">Resume Your Travel Story</h1>
          <form className="form" onSubmit={(e)=>{handleLogin(e)}}>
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
              onChange={(e)=>{handlePassword(e)}}
            />
            <button type="submit" className="form-input-submit-button">Sign In</button>
          </form>
          <Googleloginbutton buttonText={"Sign in with Google"} buttonFunction ={handleGoogleLogin}/>
          {/* <Googleloginbutton/> */}
           <p className="login-redirect">
            Don't have an account? <Link to="/regester">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
