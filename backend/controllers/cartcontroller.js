import User from "../models/usermodel.js";

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    let userData = await User.findOne({ _id: req.body.userId });
    let cartData = await userData.cartData;
    if (!cartData[req.body.itemId]) {
      cartData[req.body.itemId] = 1;
    } else {
      cartData[req.body.itemId] += 1;
    }
    await User.findByIdAndUpdate(req.body.userId, { cartData: cartData });
    return res.json({
      success: true,
      message: "Item added to cart successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error adding item to cart" });
  }
};

//remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    let userData = await User.findOne({ _id: req.body.userId });
    let cartData = await userData.cartData;
    if (cartData[req.body.itemId]) {
      cartData[req.body.itemId] -= 1;
    }
    if (cartData[req.body.itemId] <= 0) {
      delete cartData[req.body.itemId];
    }
    await User.findByIdAndUpdate(req.body.userId, { cartData: cartData });
    return res.json({
      success: true,
      message: "Item removed from cart successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error removing item from cart" });
  }
};

//fetch cart items
export const getCart = async (req, res) => {
  try {
    let userData = await User.findOne({ _id: req.body.userId });
    let cartData = userData.cartData;
    return res.json({ success: true, cartData: cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error fetching cart items" });
  }
};
