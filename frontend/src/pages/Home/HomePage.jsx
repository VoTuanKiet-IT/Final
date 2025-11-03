// File: src/pages/Home/HomePage.jsx

import React from 'react';
// Import component PostHomePage (điều chỉnh đường dẫn nếu cần)
import PostHomePage from './PostHomePage.jsx'; 
import ViewLogHistory from './ViewHistory.jsx';


const HomePage = () => {
    
    // --- GIẢ LẬP DỮ LIỆU ĐỂ TEST ---
    // (Trong ứng dụng thực tế, dữ liệu này sẽ được lấy từ API hoặc State Management)
    const mockPosts = [
        { _id: '1', title: 'Bài viết 1: Giới thiệu về ReactJS', createdAt: new Date() },
        { _id: '2', title: 'Bài viết 2: Hướng dẫn sử dụng Git', createdAt: new Date() },
    ];
    const mockPagination = { data: mockPosts, current: 1, totalPages: 5, nextPage: true };
    
    // Dữ liệu giả lập cho Lịch sử xem
    const mockViewLogs = [
        { postId: { _id: '901', title: 'Khắc phục lỗi React is not defined' }, createdAt: new Date('2025-10-31') },
        { postId: { _id: '902', title: 'Cách sử dụng Hook useState' }, createdAt: new Date('2025-10-30') },
    ];
    // ----------------------------------
    
    return (
        <div className="home-page">
            
            {/* Phần Giới thiệu/Author luôn nằm trên cùng (toàn chiều rộng) */}
            <div className="author">
                <h1 className="author__body">Xin chào. Đây là web blog chia sẻ kiến thức về lập trình</h1>
                <p className="author__body">Chúc các bạn học tập vui vẻ</p>
            </div>
            
            {/* Khối chính: Bố cục 2 cột (ví dụ: main-content và sidebar) */}
                
            {/* Cột chính: Danh sách Bài viết */}
            <div className="main-content" > 
                <PostHomePage 
                    data={mockPagination.data}
                    current={mockPagination.current}
                    totalPages={mockPagination.totalPages}
                    nextPage={mockPagination.nextPage}
                />
            </div>

            {/* Cột phụ: Lịch sử xem (Sidebar) */}
            <div className="main-viewHistory"> 
                <ViewLogHistory listviewlog={mockViewLogs} />
            </div>
        </div>
            
    );
};

export default HomePage;