import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Details from './pages/Details';

function App() {
  return (
    <Router>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom, transparent, rgba(0, 210, 255, 0.05))',
      }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/starship/:id" element={<Details />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
