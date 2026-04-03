import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './pages/Home';
import Portfolio from './pages/portfolio';
import Network from './pages/network';
import Engine from './pages/Engine';
import Scale from './pages/scale';
import Footer from './components/hero_components/footer';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/network" element={<Network />} />
        <Route path="/engine" element={<Engine />} />
        <Route path="/scale" element={<Scale />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;