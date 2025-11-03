// File: src/components/ViewLogHistory.jsx (Giả định)

import React from 'react';
import { Link } from 'react-router-dom';

// Component này nhận mảng lịch sử xem qua props tên là 'listviewlog'
const ViewLogHistory = ({ listviewlog }) => {
    
    // Kiểm tra xem dữ liệu có tồn tại và là mảng không
    if (!listviewlog || listviewlog.length === 0) {
        return (
            <section className="articles view-logs">
                <h2 className="view-logs__heading articles__heading">Lịch sử xem bài viết gần đây</h2>
                <p>Chưa có bài viết nào được xem gần đây.</p>
            </section>
        );
    }
    
    return (
        // Sử dụng className thay vì class
        <div className="container">
                <section className="articles view-logs">
                
                <h2 className="view-logs__heading articles__heading">Lịch sử xem bài viết gần đây</h2>
                
                <ul className="view-logs__list article-ul">
                    {/* Lặp qua mảng listviewlog (thay thế EJS forEach) */}
                    {listviewlog.map((log, index) => (
                        <li key={log.postId._id || index} className="view-logs__item">
                            {/* Sử dụng Link cho điều hướng */}
                            <Link to={`/post/${log.postId._id}`}>
                                {/* Chú ý: .postTitle trong EJS bị nhầm, tôi sửa lại là log.postId.title */}
                                <span className="listviewlog.postTitle">{log.postId.title}</span> 
                                
                                {/* Định dạng ngày tháng: đảm bảo log.createdAt là đối tượng Date hợp lệ */}
                                <span className="view-logs__date article-list__date">
                                    {new Date(log.createdAt).toDateString()}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
        
    );
};

export default ViewLogHistory;