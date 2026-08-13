import React from "react";
import "./App.css";

function App() {
  const products = [
    { category: "Electronics", name: "Product 1", price: 10 },
    { category: "Home", name: "Product 2", price: 20 },
    { category: "Garden", name: "Product 3", price: 30 },
    { category: "Sports", name: "Product 4", price: 40 },
  ];

  return (
    <div className="app">

      {/* Top Information */}
      <div className="top-bar">
        Task's GitHub Repository Link Upload Form :
        <a href="#">https://shorturl.at/rKu8e</a>
      </div>

      <div className="public-url">
        Public Url of this page :
        <span>https://eb99-47-29-216-35.ngrok-free.app</span>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">ShopEasy</div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        <button className="login-btn">Login</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">

        <div className="hero-text">
          <h1>Find products you love</h1>
          <p>Discover our latest products at amazing prices!</p>

          <button className="shop-btn">
            Shop Now
          </button>
        </div>

        <div className="hero-image">
          <div className="box box-top"></div>
          <div className="box box-bottom"></div>
        </div>

      </section>

      {/* Products */}
      <section className="products">

        {products.map((product, index) => (
          <div className="product-card" key={index}>

            <p className="category">
              {product.category}
            </p>

            <h3>{product.name}</h3>

            <p className="price">
              ${product.price}
            </p>

            <button className="buy-btn">
              Buy Now
            </button>

          </div>
        ))}

      </section>

    </div>
  );
}

export default App;