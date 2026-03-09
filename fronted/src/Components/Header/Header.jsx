import React from "react";
import "./Header.css";
import {assets} from '../../assets/assets.js'
const Header = () => {
  return (
    <div className="header">
      <div className="header-content">
        <h2>Order your favourite food here</h2>
        <p>
          Choose from a diverse menu featuring a delectable array of dishes
          crafted with the finest ingredients to satisfy every craving.
          Enjoy fast delivery, fresh flavors, and exclusive daily offers.
          
        </p>
        <button>Explore Menu</button>
      </div>
    </div>
  );
};

export default Header;
