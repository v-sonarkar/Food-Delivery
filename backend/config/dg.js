import mongoose from "mongoose";

const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://sonarkarsujal4_db_user:bBd5fPd2vuZhCktF@cluster0.wp2l7vz.mongodb.net/Food-Delivry"
    )
    .then(() => {
      console.log("MongoDB connected successfully");
    })
    .catch((err) => {
      console.log("MongoDB connection failed", err);
    });
};
export default connectDB;