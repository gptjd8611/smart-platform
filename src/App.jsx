import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./assets/pages/Home";
import SmartHome from "./assets/pages/SmartHome";
import Community from "./assets/pages/Community";
import "./assets/styles/scss/main.scss";
import "remixicon/fonts/remixicon.css";
function App() {
  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/smartHome" element={<SmartHome />} />
                <Route path="/community" element={<Community />} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
