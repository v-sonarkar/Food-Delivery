import React from "react";
import "./Fooditem.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../Context/StoreContext";

const Fooditem = ({
  id,
  name,
  imageUrl,
  price,
  description,
  category,
  url,
}) => {
  const { cartItems, addtoCart, removeFromCart } =
    React.useContext(StoreContext);
  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img
          className="food-item-img"
          src={url + "/images/" + imageUrl}
          alt={name}
        />
        {!cartItems[id] ? (
          <img
            src={assets.add_icon_white}
            alt="add"
            className="add"
            onClick={() => addtoCart(id)}
          />
        ) : (
          <div className="food-item-counter">
            <img
              src={assets.remove_icon_red}
              alt="remove"
              className="counter-icon"
              onClick={() => removeFromCart(id)}
            />
            <p>{cartItems[id]}</p>
            <img
              src={assets.add_icon_green}
              alt="add"
              className="counter-icon"
              onClick={() => addtoCart(id)}
            />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">₹ {price}</p>
      </div>
    </div>
  );
};

export default Fooditem;
