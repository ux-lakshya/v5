import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Directory from './components/Directory';
import RestaurantProfile from './components/RestaurantProfile';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Directory />} />
            <Route path="/restaurant/:id" element={<RestaurantProfile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

