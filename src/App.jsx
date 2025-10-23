import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'

import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx';

function App() {
  return (
    <>
    <Navbar />

    <main className="min-h-screen">
        <Routes>
         <Route path="/" element={<Home />} />
        </Routes>
      </main>
    </>
    );
}

export default App;

