// File: src/components/common/Header.jsx

import React from 'react';
import { Link } from 'react-router-dom'; 

const Header = ({ userName }) => { 
    // Icon SVG đã được định nghĩa là một component React 
    const SearchIcon = () => (
        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.79167 13.4583C10.9213 13.4583 13.4583 10.9213 13.4583 7.79167C13.4583 4.66205 10.9213 2.125 7.79167 2.125C4.66205 2.125 2.125 4.66205 2.125 7.79167C2.125 10.9213 4.66205 13.4583 7.79167 13.4583Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14.875 14.875L11.7938 11.7938" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );
    return (
        <div className="container"> 
            <header className="header">
              <Link to="/" className="header__logo">Hutech Blog</Link>
              <nav className="header__nav">
                  <ul className="header__nav-list">
                      <li>
                          <Link to="/" className="">Trang chủ</Link>
                      </li>
                      <li>
                          <Link to="/about" className="">Về chúng tôi</Link>
                      </li>
                      <li>
                          <Link to="/contact" className="">Liên hệ</Link>
                      </li>
                      <li>
                          <div className="header__button">
                              <button className="searchBtn" aria-expanded="false">
                                  Tìm kiếm
                                  <SearchIcon />
                              </button>
                          </div>
                      </li>
                  </ul>
              </nav>
              {/* Khối tài khoản (thay thế logic EJS bằng JavaScript/JSX) */}
              <div className="header__account">
                  {/* Sử dụng điều kiện JavaScript: userName ? (Hiển thị tên) : (Hiển thị Đăng nhập) */}
                  {userName ? (
                      <Link to="/admin" className="admin-link">
                          {userName}
                      </Link>
                  ) : (
                      <Link to="/login" className="login-link">
                          Đăng nhập
                      </Link>
                  )}
                  {/* Tùy chọn: Thêm nút Đăng xuất */}
                  {/* {userName && (
                      <Link to="/logout" className="logout-link">
                          (Đăng xuất)
                      </Link>
                  )}
                  */}
              </div>
            </header>
        </div>
    );
};

export default Header;