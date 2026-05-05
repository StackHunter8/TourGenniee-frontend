import React from 'react'
import "./refund.css";
import Navbar from '../../Components/navbar/navbar';
import Footer from '../../Components/footer/footer';

export default function Refund() {
  return (
     <div className='refund-outer'>
            <Navbar/>
            <div className='refund-container'>
                <h1 className='refund-title'>Refund Policy – TourGennie</h1>
    
      <p>Last updated: 2026</p>

      <section>
        <h2>1. Eligibility</h2>
        <p>
          Refunds are applicable only in cases of failed transactions or service issues.
        </p>
      </section>

      <section>
        <h2>2. Processing Time</h2>
        <p>
          Approved refunds will be processed within 5–7 business days.
        </p>
      </section>

      <section>
        <h2>3. Cancellations</h2>
        <p>
          Refunds for cancellations depend on vendor policies.
        </p>
      </section>

      <section>
        <h2>4. Contact</h2>
        <p>
          For refund requests, contact us at: support@tourgennie.com
        </p>
      </section>
    
           
    
            <p>
              By using our platform, you agree to comply with these terms.
            </p>
            </div>
            <Footer/>
        </div>
  )
}
