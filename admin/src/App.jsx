import React from 'react'
import Navbar from './components/navbar/Navbar'
import Sidebar from './components/sidebar/sidebar'
import Add from './pages/add/Add'
import List from './pages/list/List'
import Order from './pages/orders/Order'
import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const url = "http://localhost:4000";

  return (
    <div>
      <ToastContainer />
      <Navbar />
      <hr />
      <div className="appcontent">
        <Sidebar />
        <Routes>
          <Route path='/add' element={< Add url={url} />} />
          <Route path='/list' element={< List url={url} />} />
          <Route path='/orders' element={< Order url={url} />} />
        </Routes>
      </div>
    </div>
  )
}

export default App