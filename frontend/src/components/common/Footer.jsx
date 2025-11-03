// File: src/components/common/Footer.jsx (giả định)

import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        // Sử dụng className thay vì class
        <footer className="footer">
            &copy; {currentYear} Tuấn Kiệt • Lê Đạt • Ngôn Ngữ Phát Triển Ứng Dụng
        </footer>
    );
};

export default Footer;