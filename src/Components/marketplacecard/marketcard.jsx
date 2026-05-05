import React from 'react';
import './marketcard.css';

import { useNavigate } from 'react-router-dom';


export default function Marketcard({ id,img, title, description, price }) {
     const handlePayment = async () => {
  const res = await fetch("http://10.42.110.51:8080/payment/create-order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: price,
    }),
  });

  const order = await res.json();

  const options = {
    key: "rzp_test_SljnOuU0pXM2Sb",
    amount: order.amount,
    currency: "INR",
      method: {
    upi: true
  },

    name: "TourGennie",
    description: title,
    order_id: order.id,

    handler: function (response) {
      alert("Payment Successful");

      // call backend
      fetch("http://10.42.110.51:8080/payment/success", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentId: response.razorpay_payment_id,
          productName: title,
          amount: price,
        }),
      });
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};
  return (
    
    //     <div className='styles-card}'>
    //   <img src={img} alt={title} className='styles-image'/>
    //   <div className='styles-content'>
    //     <h2 className='styles-title'>{title}</h2>
    //     <p className='styles-description'>{description}</p>
    //     <p className='styles-price'>${price}</p>
    //   </div>
    // </div>

     <div className="market-card">
      <div className="market-card-image" style={{ backgroundImage: `url(${img})` }} ></div>
      <h3 className='market-card-title'>{title}</h3>
      <p className='market-card-subtitle'>{description}</p>
      <span className='market-card-price'>{price}</span>
      <button className="btn-card" onClick={handlePayment}>Buy Now</button>
    </div>
    
  )
}
