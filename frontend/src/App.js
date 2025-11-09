import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MagentoHostingPage from './pages/MagentoHostingPage';
import AgencyPage from './pages/AgencyPage';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/magento-hosting" element={<MagentoHostingPage />} />
          <Route path="/agency" element={<AgencyPage />} />
          {/* Placeholder routes */}
          <Route path="/laravel-hosting" element={<MagentoHostingPage />} />
          <Route path="/woocommerce-hosting" element={<MagentoHostingPage />} />
          <Route path="/wordpress-hosting" element={<MagentoHostingPage />} />
          <Route path="/pricing" element={<HomePage />} />
          <Route path="/contact" element={<AgencyPage />} />
          <Route path="/about" element={<HomePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;