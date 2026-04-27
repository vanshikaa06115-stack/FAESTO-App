import React from 'react'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/Home'
import Cart from './pages/cart/Cart'
import Placeorder from './pages/placeorder/Placeorder'
import { useState } from 'react'
import Login from './components/login/Login'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import Myorder from './pages/myorders/Myorder'
const App = () => {

  const [showlogin, setshowlogin] = useState(false);
  return (
    <>
      <ToastContainer />
      {showlogin ? <Login setshowlogin={setshowlogin} /> : <></>}
      <div className='app'>
        <Navbar setshowlogin={setshowlogin} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<Placeorder />} />
          <Route path='/myorders' element={<Myorder />} />
        </Routes>

      </div>
      <Footer />
    </>
  )
}

export default App
