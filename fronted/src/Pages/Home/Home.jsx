import React from "react";
import "./Home.css";
import Header from "../../Components/Header/Header.jsx";
import Exploremenu from "../../Components/Exploremenu/Exploremenu.jsx";
import FoodDisplay from "../../Components/FoodDisplay/FoodDisplay.jsx";
import AppDownload from "../../Components/AppDownload/AppDownload.jsx";

const Home = () => {
  const [category, setCategory] = React.useState("All");
  return (
    <div>
      <div id="home">
        <Header />
      </div>
      <div id="explore-menu">
        <Exploremenu category={category} setCategory={setCategory} />
        <FoodDisplay category={category} />
      </div>
      <div id="app-download">
        <AppDownload />
      </div>
    </div>
  );
};

export default Home;
