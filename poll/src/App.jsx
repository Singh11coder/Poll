import React,{useState} from 'react'
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Home from "./pages/Home.jsx";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { MyStoreProvider } from './context/AuthContext.jsx';


const App = () => {


  return (
   <MyStoreProvider>
     <BrowserRouter>
        <Routes>
           <Route path="/" element={<Navigate to="/login" />} />
           <Route path="/login" element={<Login/>} />
           <Route path="/register" element={<Register/>} />
           <Route path="/home" element={<Home/>} />
        </Routes>
     </BrowserRouter>
   </MyStoreProvider>
  )
}

export default App;
