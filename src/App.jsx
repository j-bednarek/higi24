
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import './fonts.css';
import MainPage from './pages/main page/MainPage'
import ProductsPage from './pages/products page/ProductsPage'
import AdminPanel from './pages/admin panel/AdminPanel'
import ContactPage from './pages/contact page/ContactPage'
import AboutUsPage from './pages/about us page/AboutUsPage'

import { useState, useEffect } from "react";

export function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => setSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}
function App() {
 
  return (
 <BrowserRouter>
      <div className='wrapper'>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/aboutUs" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>

      </div>
    </BrowserRouter>
  )
}

export default App
