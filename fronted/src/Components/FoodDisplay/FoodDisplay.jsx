import React from 'react'
import "./FoodDisplay.css"
import { StoreContext } from '../../Context/StoreContext.jsx'
import Fooditem from '../Fooditem/Fooditem.jsx'


const FoodDisplay = ({category}) => {
    const {food_list} = React.useContext(StoreContext);
  return (
    <div className="food-display" id="food-display">
        <h2>Top dishes near you</h2>
        <div className="food-display-list">
            {food_list.map((item,index)=>{
                if(category==="All" || item.category===category){

                
                return(
                    <Fooditem key={index} id={item._id} name={item.name}
                    imageUrl={item.imageUrl} price={item.price}
                    description={item.description}
                     category={category} url="http://localhost:4000"/>
                )
            }
            })}
        </div>
    </div>
  )
}

export default FoodDisplay