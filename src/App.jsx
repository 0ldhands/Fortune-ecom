import React, { createContext, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Setting from "./Pages/Setting.jsx";
import Contact from "./Pages/Contact.jsx";
import Signin from "./Pages/Signin.jsx";
import Signup from "./Pages/Signup.jsx";
import Cart from "./Component/Cart.jsx";
import Other from "./Component/Other.jsx"
import Admin from "./Pages/Admin.jsx";

export const Globalstate = createContext();

const App = () => {

  const[user,setUser]=useState([])
  const[product,setProduct]=useState([])
  const[cart,setCart]=useState([])
  const[check,setCheck]=useState([])

  return (
    <Globalstate.Provider value={{user,setUser,product,setProduct,cart,setCart,check,setCheck}}>
      <Router>
        <Routes>
          <Route path="/" element={<Signin />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Setting" element={<Setting />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/Cart" element={<Cart/>} />
          <Route path="/Other" element={<Other/>} />
          <Route path="/Admin" element={<Admin/>} />
        </Routes>
      </Router>
    </Globalstate.Provider>
  );
};

export default App;
