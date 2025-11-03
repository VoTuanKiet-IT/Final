// File: src/pages/Post/PostPage.jsx (Giả định)

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios'; // Cần cài đặt và sử dụng thư viện fetch/axios cho AJAX

const PostPage = ({ 
    postData, 
    comments, 
    initialAvgRating, 
    initialUserRating, 
    userId, 
    userName, 
    csrfToken 
}) => {
    // State cho việc quản lý đánh giá của người dùng
    const [userRating, setUserRating] = useState(initialUserRating || 0);
    const [avgRating, setAvgRating] = useState(initialAvgRating || 'N/A');
    const [ratingMessage, setRatingMessage] = useState('');
    const [isSaved, setIsSaved] = useState(false); // State quản lý trạng thái lưu bài viết

    // Cần đảm bảo PostData và comments là hợp lệ
    if (!postData) {
        return <div>Không tìm thấy bài viết.</div>;
    }

    const postId = postData._id;

    // --- LOGIC ĐÁNH GIÁ SAO ---
    const handleStarClick = async (rating) => {
        if (!userId) {
            alert("Vui lòng đăng nhập để đánh giá.");
            return;
        }

        try {
            // Thay thế logic AJAX/fetch bằng axios (hoặc fetch tiêu chuẩn của React)
            const response = await axios.post('/post/rate', {
                postId: postId,
                numbStar: rating,
                _csrf: csrfToken
            }, {
                headers: { 'Content-Type': 'application/json' }
            });

            const data = response.data;

            if (data.status === 'success') {
                setUserRating(rating);
                // Cập nhật điểm trung bình nếu server trả về (tùy chọn)
                if (data.newAvgRating) {
                    setAvgRating(data.newAvgRating);
                }
                setRatingMessage(data.message || 'Cảm ơn bạn đã đánh giá!');
                setTimeout(() => setRatingMessage(''), 3000); // Xóa thông báo sau 3s
            } else {
                alert(`Lỗi: ${data.message}`);
            }

        } catch (error) {
            console.error('Lỗi AJAX Đánh giá:', error);
            alert('Lỗi kết nối hoặc server. Vui lòng thử lại.');
        }
    };
    
    // --- LOGIC LƯU BÀI VIẾT ---
    const handleSavePost = async (e) => {
        e.preventDefault();
        
        try {
            const response = await axios.post('/post/save', {
                postId: postId,
                _csrf: csrfToken
            }, {
                 headers: { 'Content-Type': 'application/json' }
            });

            const data = response.data;
            const action = data.status === 'saved' ? 'Lưu' : 'Gỡ';
            
            if (data.status === 'saved' || data.status === 'unsaved') {
                setIsSaved(data.status === 'saved');
                alert(data.message);
            } else {
                alert(data.message || 'Lỗi không xác định.');
            }

        } catch (error) {
            console.error('Lỗi AJAX Lưu bài viết:', error);
            alert('Lỗi kết nối hoặc server.');
        }
    };


    // --- PHẦN JSX CHÍNH ---
    return (
        <div className="post-page-container">
            <h1>{postData.title}</h1>

            <div className="post-meta">
                {/* Đánh giá trung bình */}
                <div className="avg-rating-display">
                    Đánh giá trung bình: <strong>{avgRating || 'N/A'} / 5</strong>
                </div>

                {/* Khu vực Đánh giá của người dùng */}
                <section className="rating-section">
                    {userId ? (
                        <>
                            <h4>Đánh giá của bạn:</h4>
                            <div className="star-rating" data-post-id={postId}>
                                {/* Lặp qua 5 sao */}
                                {[...Array(5)].map((_, i) => {
                                    const value = i + 1;
                                    return (
                                        <span 
                                            key={value}
                                            className={`star ${value <= userRating ? 'selected' : ''}`}
                                            data-value={value}
                                            onClick={() => handleStarClick(value)}
                                        >
                                            &#9733; {/* Mã Unicode của ngôi sao */}
                                        </span>
                                    );
                                })}
                                <span id="currentRatingValue" style={{ marginLeft: '10px' }}>
                                    ({userRating} sao)
                                </span>
                                <span 
                                    id="ratingMessage" 
                                    style={{ 
                                        color: 'green', 
                                        marginLeft: '10px', 
                                        display: ratingMessage ? 'inline' : 'none' 
                                    }}
                                >
                                    {ratingMessage}
                                </span>
                            </div>
                        </>
                    ) : (
                        <p>Vui lòng <Link to="/login">đăng nhập</Link> để đánh giá bài viết này.</p>
                    )}
                </section>

                {/* Khu vực Lưu bài viết */}
                <div className="save-post-container">
                    {userName ? (
                        <form onSubmit={handleSavePost} className="save-post-form">
                            <input type="hidden" name="postId" value={postId} />
                            {/* Input CSRF token thường được ẩn trong form, nhưng trong React, 
                                chúng ta truyền nó qua state/context nếu dùng AJAX */}
                            {/* <input type="hidden" name="_csrf" value={csrfToken} /> */} 
                            
                            <button type="submit" className={`btn ${isSaved ? 'btn-success' : 'btn-primary'}`}>
                                {isSaved ? 'Đã Lưu' : 'Lưu Bài Viết'}
                            </button>
                        </form>
                    ) : (
                        <p>Vui lòng đăng nhập để lưu bài viết.</p>
                    )}
                </div>
            </div>

            <hr />

            {/* Nội dung bài viết */}
            <article className="article">
                {/* Cần xử lý data.body có thể chứa HTML (sử dụng dangerouslySetInnerHTML) */}
                <div dangerouslySetInnerHTML={{ __html: postData.body }} />
            </article>

            {/* Khu vực Bình luận */}
            <section className="comments-section">
                <h3 className="comments-section__heading">Bình Luận ({comments ? comments.length : 0})</h3>

                <div className="comment-list">
                    {comments && comments.length > 0 ? (
                        comments.map(comment => (
                            <div key={comment._id || comment.createdAt} className="comment-item">
                                <p className="comment-user">
                                    <strong>{comment.userId.name || 'Người dùng ẩn danh'}</strong> 
                                    <span className="comment-date"> - {new Date(comment.createdAt).toLocaleDateString('vi-VN')}</span>
                                </p>
                                <p className="comment-content">{comment.content}</p>
                            </div>
                        ))
                    ) : (
                        <p>Chưa có bình luận nào. Hãy là người đầu tiên!</p>
                    )}
                </div>

                {/* Form Thêm Bình Luận */}
                {userId && (
                    <>
                        <hr />
                        <h4>Thêm Bình Luận Mới</h4>
                        {/* Lưu ý: Form bình luận này vẫn sử dụng submit form truyền thống */}
                        <form action="/comment/add" method="POST" className="comment-form">
                            <input type="hidden" name="postId" value={postId} />
                            <input type="hidden" name="_csrf" value={csrfToken} /> 
                            
                            <div className="form-group">
                                <textarea name="content" rows="4" placeholder="Viết bình luận của bạn tại đây..." required className="form-control"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">Gửi Bình Luận</button>
                        </form>
                    </>
                )}
                {!userId && (
                    <p className="login-prompt">Vui lòng <Link to="/login">đăng nhập</Link> để bình luận.</p>
                )}
            </section>

            {/* CSS cho sao Rating nên được chuyển sang file CSS/SCSS */}
        </div>
    );
};

export default PostPage;