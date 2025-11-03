// File: src/components/PostHomePage.jsx (hoặc ArticleList.jsx)

import React from 'react';
import { Link } from 'react-router-dom';

const PostHomePage = ({ data, current, totalPages, nextPage }) => {
    // data: danh sách bài viết [{_id, title, createdAt}, ...]
    // current: trang hiện tại (số)
    // totalPages: tổng số trang (số)
    // nextPage: có trang kế tiếp hay không (boolean)

    // Tạo danh sách các số trang để render pagination list
    const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="container">
            <section className="articles">
                        
                <h2 className="articles__heading">Bài viết mới nhất</h2>
                
                <ul className="article-ul">
                    {/* Lặp qua danh sách bài viết (thay thế EJS forEach) */}
                    {data.map(post => (
                        <li key={post._id}>
                            {/* Sử dụng Link cho điều hướng */}
                            <Link to={`/post/${post._id}`}>
                                <span>{post.title}</span>
                                {/* Chuyển đổi ngày tháng: đảm bảo post.createdAt là một đối tượng Date hợp lệ */}
                                <span className="article-list__date">
                                    {new Date(post.createdAt).toDateString()}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Phần Phân Trang (Pagination) */}
                <nav className="pagination">
                    {/* Nút "Bài viết mới hơn" (Trang trước) */}
                    {current > 1 && (
                        <Link 
                            className="pagination__link" 
                            to={`/?page=${parseInt(current) - 1}`}
                        >
                            &lt; Bài viết mới hơn
                        </Link>
                    )}

                    {/* Nút "Bài viết cũ hơn" (Trang kế tiếp) */}
                    {nextPage && (
                        <Link 
                            className="pagination__link" 
                            to={`/?page=${parseInt(current) + 1}`}
                        >
                            Bài viết cũ hơn &gt;
                        </Link>
                    )}
                    
                    {/* Danh sách các số trang */}
                    <ul className="pagination__list">
                        {pageNumbers.map(i => (
                            <li key={i} className="pagination__item">
                                <Link 
                                    className={`pagination__page-link ${i === current ? 'active' : ''}`}
                                    to={`/?page=${i}`}
                                >
                                    {i}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </section>
        </div>
        
    );
};

export default PostHomePage;