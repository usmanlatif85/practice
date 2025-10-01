import { BrowserRouter, Routes, Route,NavLink, Link} from "react-router";
import React from 'react'
import About from "../about/About";
import Navbar from "../../navbar/Navbar";
import Home from "../home/Home";
import Buying from "../buying/Buying";
import Selling from "../selling/Selling";
import Renting from "../renting/Renting"
import Contact from "../contact/Contact";

const Routing = () => {
  return (
    <div>
      <BrowserRouter>
<Navbar/>
      <Routes>
      
<Route path="/" element={<Home/>}/>
<Route path="/about" element={<About/>}/>
<Route path="/buying" element={<Buying/>}/>
<Route path="/renting" element={<Renting/>}/>
<Route path="/selling" element={<Selling/>}/>
<Route path="/contact" element={<Contact/>}/>


      </Routes>
      
      </BrowserRouter>
    </div>
  )
}

export default Routing;
