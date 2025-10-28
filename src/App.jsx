import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx';
// import About from './pages/About.jsx';
import Plan from './pages/Plan.jsx';

function App() {
  return (
    <>
    <Navbar />

    <main className="min-h-screen">
        <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/plans" element={<Plan />} />
        </Routes>
      </main>
    </>
    );
}

export default App;

