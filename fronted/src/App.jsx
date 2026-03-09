import React from 'react'
import Navbar from './Components/Navbar/Navbar.jsx'
import {Routes , Route} from 'react-router-dom'
import Home from './Pages/Home/Home.jsx'
import Cart from './Pages/Cart/Cart.jsx'
import Placeorder from './Pages/Placeorder/Placeorder.jsx'
import './App.css'
import Footer from './Components/Footer/Footer.jsx'
import LoginPopup from './Components/LoginPopup/LoginPopup.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Verify from './Pages/Verify/Verify.jsx'
import MyOrders from './Pages/MyOrders/MyOrders.jsx'

const App = () => {
  const [showlogin , setShowlogin] = React.useState(false);
  return (
    <>
    <ToastContainer />
    {showlogin ?<LoginPopup  setShowlogin={setShowlogin} /> : null}
    <div className="app">
      <Navbar  setShowlogin={setShowlogin} />
      <Routes>
        <Route path='/' element ={<Home />} />
        <Route path='/cart' element ={<Cart />} />
        <Route path='/order' element ={<Placeorder />} />  
          <Route path='/myorders' element ={<MyOrders />} />
        <Route path='/verify' element ={<Verify />} />

      </Routes>
      
    </div>
    <Footer/>
    </>
    
  )
}

export default App