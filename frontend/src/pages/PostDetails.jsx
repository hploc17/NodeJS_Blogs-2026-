import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null); // Thêm trạng thái báo lỗi

  useEffect(() => {
    const fetchPost = async () => {
      try {
        console.log("1. Đang gọi API với ID:", id);
        
        // Nhớ đảm bảo port 5000 khớp với backend của bạn
        const response = await fetch(`http://localhost:5000/posts/${id}`);
        const data = await response.json();
        
        console.log("2. Dữ liệu Backend trả về cho React:", data); 

        if (response.ok) {
          // Xử lý thông minh: Nếu backend bọc dữ liệu trong biến data thì lấy data.data, nếu không thì lấy thẳng data
          const actualPost = data.data ? data.data : data;
          setPost(actualPost);
        } else {
          setError(data.message || "Lỗi API từ Backend");
        }
      } catch (err) {
        console.error("Lỗi fetch:", err);
        setError("Không thể kết nối đến Backend (Kiểm tra lại server chạy chưa hoặc lỗi CORS)");
      }
    };

    fetchPost();
  }, [id]);

  // Nếu có lỗi, in hẳn lỗi ra màn hình
  if (error) {
    return <div style={{ color: 'red', marginTop: '20px' }}><strong>Lỗi:</strong> {error}</div>;
  }

  // Nếu đang chờ API gọi xong
  if (!post) {
    return <div style={{ marginTop: '20px', fontSize: '1.2rem' }}>⏳ Đang tải dữ liệu bài viết...</div>;
  }

  return (
    <>
      <Link to="/" style={{ display: 'inline-block', marginBottom: '20px', fontWeight: 'bold' }}>
        &larr; Quay lại trang chủ
      </Link>

      {/* Dùng dấu ? (Optional Chaining) để React không bị sập nếu vô tình thiếu dữ liệu */}
      <h1>{post?.title || "Bài viết không có tiêu đề"}</h1>
      
      <div style={{ color: 'var(--gray)', marginBottom: '30px', fontSize: '0.9rem' }}>
        Viết bởi <strong>{post?.author || 'Ẩn danh'}</strong> | 
        Chuyên mục: {post?.category || 'Chưa phân loại'} | 
        {post?.createdAt ? new Date(post.createdAt).toDateString() : ''}
      </div>

      <article className="article">{post?.body || "Bài viết chưa có nội dung."}</article>
    </>
  );
}

export default PostDetail;