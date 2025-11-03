// File: src/layouts/HomeLayout.jsx

import React from 'react';
import { Outlet } from 'react-router-dom';

// Import các component chung (nếu có Header/Sidebar/Footer chung)
// Ví dụ: import Header from '../components/common/Header.jsx'; 

const HomeLayout = () => {
  return (
    <div className="home-layout">
      {/* Giả lập Header/Navigation Bar */}
      <header style={{ 
        backgroundColor: '#4CAF50', // Màu xanh lá cây
        color: 'white', 
        padding: '15px 30px', 
        textAlign: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, fontSize: '1.5em' }}>Trang Chủ Hệ Thống</h1>
      </header>

      {/* Vùng chính chứa nội dung của trang con (HomePage.jsx) */}
      <main style={{ 
        minHeight: '80vh', 
        padding: '50px 20px', 
        backgroundColor: '#f9f9f9' 
      }}>
        {/* Outlet chèn nội dung của Route con vào đây */}
        <Outlet /> 
      </main>

      {/* Giả lập Footer */}
      <footer style={{ 
        backgroundColor: '#333', 
        color: 'white', 
        padding: '10px 0', 
        textAlign: 'center',
        fontSize: '0.8em'
      }}>
        © 2025 Bản quyền. Mọi quyền được bảo lưu.
      </footer>
    </div>
  );
};

export default HomeLayout;