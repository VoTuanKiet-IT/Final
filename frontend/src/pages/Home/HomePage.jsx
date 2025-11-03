// File: src/pages/Home/HomePage.jsx

import React from 'react';

// Component HomePage sẽ hiển thị thông báo Chào Mừng
const HomePage = () => {
  return (
    <div className="welcome-section" style={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      textAlign: 'center',
      padding: '40px',
      borderRadius: '8px',
      backgroundColor: 'white',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: '#4CAF50', marginBottom: '15px' }}>
        🎉 Chào Mừng Bạn Trở Lại Hệ Thống!
      </h2>
      <p style={{ fontSize: '1.1em', color: '#555' }}>
        Đây là trang chủ mặc định của ứng dụng.
      </p>
      <p style={{ color: '#777' }}>
        Nội dung này được render bên trong HomeLayout.
      </p>
    </div>
  );
};

export default HomePage;