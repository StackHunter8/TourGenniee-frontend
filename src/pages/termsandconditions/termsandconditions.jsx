import React from 'react'
import './termsandconditions.css';
import Navbar from '../../Components/navbar/navbar';
import Footer from '../../Components/footer/footer';

export default function Termsandconditions() {
  return (
    <div className='terms-outer'>
        <Navbar/>
        <div className='terms-container'>
            <h1 className='terms-title'>Terms and Conditions – TourGennie</h1>

        <p>
          Welcome to TourGennie. By using our platform, you agree to the following terms:
        </p>

        <ol>
          <li>1.Users can browse and purchase travel-related products/services listed on our platform.</li>
          <li>2.All payments are processed securely via Razorpay.</li>
          <li>3.We are not responsible for third-party service issues (vendors, bookings, etc.).</li>
          <li>4.Prices listed are subject to change without prior notice.</li>
          <li>5.Users must provide accurate details during checkout.</li>
          <li>6.Any misuse of the platform may result in account suspension.</li>
        </ol>

        <p>
          By using our platform, you agree to comply with these terms.
        </p>
        </div>
        <Footer/>
    </div>
  )
}
