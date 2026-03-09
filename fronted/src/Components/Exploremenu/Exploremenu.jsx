import React from 'react'
import "./Exploremenu.css"
import {menu_list} from '../../assets/assets'

const Exploremenu = ({category, setCategory}) => {

  return (
    <div className="explore-menu">
        <h1>Explore Our Menu</h1>
        <p className='explore-menu-text'>Choose from a diverse menu featuring a delectable array of dishes </p>

<div className="explore-menu-list">
    {menu_list.map((item,index)=>(
                <div key={index} onClick={() => setCategory(prev=>prev===item.menu_name? "All" : item.menu_name)} className="explore-menu-list-item">
                <img className={category===item.menu_name?"active":""} src={item.menu_image} alt={item.name} />
                
                <p>{item.menu_name}</p>
                {category===item.menu_name?<hr/>:null}
                
                </div>
            )
        )}
</div>

    </div>
  )
}



export default Exploremenu