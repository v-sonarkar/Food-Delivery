import food from "../models/foodmodel.js";
import fs from "fs";

// Controller to add a new food item
export const addFood = async (req, res) => {
  let image_filename = `${req.file.filename}`;

  const newFood = new food({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    imageUrl: image_filename,
  });
  try {
    await newFood.save();
    res.json({ success: true, message: "Food item added successfully" });
  } catch (error) {
    // Delete the uploaded image file if saving to database fails
    fs.unlink(`uploads/${image_filename}`, (err) => {
      if (err) {
        console.error("Error deleting the file:", err);
      }
    });
    res.json({ success: false, error: error.message });
  }
};

// Controller to get all food items
export const listFood = async (req, res) => {
  try {
    const foods = await food.find({});
    res.json({ success: true, data: foods });
  } catch (error) {
    console.error("Error fetching food items:", error);
    res.json({ success: false, error: error.message });
  }
};

//remove food item
export const removeFood = async (req, res) => {
  try {
    const foodItem = await food.findById(req.body._id);
    fs.unlink(`uploads/${foodItem.imageUrl}`, (err) => {}); // Delete the image file associated with the food item

    await food.findByIdAndDelete(req.body._id);
    res.json({ success: true, message: "Food item removed successfully" });
  } catch (error) {
    console.error("Error removing food item:", error);
    res.json({ success: false, error: error.message });
  }
};
