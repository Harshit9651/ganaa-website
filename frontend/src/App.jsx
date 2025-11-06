import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MainLayout from './MainComponents/MainLayout';
import Home from './Pages/home';
import AboutUs from './Pages/about';
import Center from './Pages/center';
import Service from './Pages/Services';
import ContactUs from './Pages/ContactUs';
import Admin from './Pages/Admin';
import Blogs from './Pages/Blogs';
import BlogDetailPage from './Blog/BlogDetailPage';

const App = () => {
  return (
    <Router>
      <div className="font-sans text-gray-800">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin/*" element={<Admin />} />
          <Route element={<MainLayout />}>
            <Route path="/about" element={<AboutUs />} />
            <Route path="/centers" element={<Center />} />
            <Route path="/centers/:centerId" element={<Center />} />
            <Route path="/services" element={<Service />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/blog" element={<Blogs />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
};

export default App;

