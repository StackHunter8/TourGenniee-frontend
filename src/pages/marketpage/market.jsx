import React, { useEffect, useState } from "react";
import "./market.css";
import Navbar from "../../Components/navbar/navbar";
import Footer from "../../Components/footer/footer";
import Marketcard from "../../Components/marketplacecard/marketcard";
import axios from "axios";

export default function Market() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // optional loading state
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/community/getallarticles",
        );
        setProducts(response.data); // assuming the API returns an array
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  console.log(products);
  

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!products.length) return <p>No products available</p>;
  return (
    <div className="homepage">
      <Navbar />
      <div className="market-section-outer">
        <div className="about-section">
          <h1 className="about-section-heading">
            {" "}
            Discover the Soul of Jharkhand: Authentic Handicrafts Direct from
            Artisans
          </h1>
          <h2 className="about-section-tagline">
            Explore a curated collection of local handicrafts, tribal art,
            organic products, and souvenirs, connecting you with the heart of
            Indian craftsmanship.
          </h2>
        </div>
      </div>
      {/* <Marketcard/> */}

      <div
        style={{
             width: "100%",   
             marginBottom : "0",
             marginTop:"3rem",
          display: "grid",
           gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
          padding: "20px",
          alignItems: "stretch" /* Forces all cards in a row to equal height */,
        }}
      >
        {products.map((product) => (
          <Marketcard
            key={product.id}
            id={product.id}
            img={product.images?.[0]|| ""}
            title={product.articleName}
            description={product.description}
            price={product.price}
          />
        ))}
      </div>

      <Footer />
    </div>
  );
}
