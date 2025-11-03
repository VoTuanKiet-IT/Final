// File: src/layouts/HomeLayout.jsx

import React from 'react';
import { Outlet } from 'react-router-dom';

// Import các component chung (nếu có Header/Sidebar/Footer chung)
import Header from "../components/common/Header";
import Footer from '../components/common/Footer';
import '../styles/index.scss';

const HomeLayout = () => {
  return (
    <div className="home-layout">
      <Header />
      {/* Vùng chính chứa nội dung của trang con (HomePage.jsx) */}
      <main style={{ 
        minHeight: '80vh', 
        padding: '50px 20px', 
        backgroundColor: '#f9f9f9' 
      }}>
        {/* Outlet chèn nội dung của Route con vào đây */}
        <div className="container">
          <Outlet /> 
        </div>
      </main>

      {/* Giả lập Footer */}
      <Footer />
    </div>
  );
};

export default HomeLayout;