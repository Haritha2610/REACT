
import './App.css';

import {
  FaHome,
  FaShoppingBag,
  FaInfoCircle,
  FaPhone,
  FaShoppingCart
} from 'react-icons/fa';

function App() {
  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">

        <h2 className="logo">MyShop</h2>

        <ul className="nav-links">
          <li>
            <FaHome /> Home
          </li>

          <li>
            <FaShoppingBag /> Products
          </li>

          <li>
            <FaInfoCircle /> About
          </li>

          <li>
            <FaPhone /> Contact
          </li>
        </ul>

        <button className="cart-btn">
          <FaShoppingCart /> Cart
        </button>

      </nav>

      {/* Fashion Background Image */}
      <section className="hero">
  <div className="hero-content">
    <h1>Welcome to MyShop</h1>
    <p>Discover Amazing Fashion Collections</p>
    <button className="shop-btn">Shop Now</button>
  </div>
</section>

    </div>
  );
}

export default App;
