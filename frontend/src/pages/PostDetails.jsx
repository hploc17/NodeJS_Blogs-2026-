import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './PostDetail.css';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  // --- State cho Comments ---
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [commentError, setCommentError] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);

  // Helper để giải mã JWT
  const parseJwt = (token) => {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
      return null;
    }
  };

  // Lấy token từ localStorage (giả sử bạn lưu token với key 'token' sau khi đăng nhập)
  const token = localStorage.getItem('token');
  const isLoggedIn = !!token;
  const decodedToken = token ? parseJwt(token) : null;
  const isAdmin = decodedToken?.role === 'admin';

  // ---- Fetch bài viết ----
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`http://localhost:5000/posts/${id}`);
        const data = await response.json();
        if (response.ok) {
          setPost(data.data ? data.data : data);
        } else {
          setError(data.message || "Lỗi API từ Backend");
        }
      } catch (err) {
        setError("Không thể kết nối đến Backend");
      }
    };
    fetchPost();
  }, [id]);

  // ---- Fetch danh sách bình luận ----
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await fetch(`http://localhost:5000/posts/${id}/comments`);
        const data = await response.json();
        if (response.ok) {
          setComments(data.data || []);
        }
      } catch (err) {
        console.error("Lỗi lấy bình luận:", err);
      }
    };
    fetchComments();
  }, [id]);

  // ---- Gửi bình luận mới ----
  const handleSubmitComment = async (e) => {
    e.preventDefault();
    setCommentError('');

    if (!newComment.trim()) {
      setCommentError('Vui lòng nhập nội dung bình luận.');
      return;
    }

    setCommentLoading(true);
    try {
      const response = await fetch(`http://localhost:5000/posts/${id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ content: newComment }),
      });

      const data = await response.json();

      if (response.ok) {
        // Thêm bình luận mới lên đầu danh sách
        setComments((prev) => [data, ...prev]);
        setNewComment('');
      } else if (response.status === 401) {
        setCommentError('Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.');
      } else {
        setCommentError(data.message || 'Lỗi khi gửi bình luận.');
      }
    } catch (err) {
      setCommentError('Không thể kết nối đến máy chủ.');
    } finally {
      setCommentLoading(false);
    }
  };

  // ---- Xóa bình luận ----
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa bình luận này?")) return;

    try {
      const response = await fetch(`http://localhost:5000/comments/${commentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setComments((prev) => prev.filter(c => c._id !== commentId));
      } else {
        const data = await response.json();
        alert(data.message || 'Lỗi khi xóa bình luận');
      }
    } catch(err){
      alert('Không thể kết nối đến máy chủ.');
    }
  };
  if (error) return <div className="post-error"><strong>Lỗi:</strong> {error}</div>;
  if (!post) return <div className="post-loading">⏳ Đang tải dữ liệu bài viết...</div>;

  return (
    <>
      <Link to="/" className="back-link">&larr; Quay lại trang chủ</Link>

      <h1>{post?.title || "Bài viết không có tiêu đề"}</h1>

      <div className="post-meta">
        Viết bởi <strong>{post?.author || 'Ẩn danh'}</strong> |
        Chuyên mục: {post?.category || 'Chưa phân loại'} |
        {post?.createdAt ? new Date(post.createdAt).toDateString() : ''}
      </div>

      <article className="article">{post?.body || "Bài viết chưa có nội dung."}</article>

      {/* ===== PHẦN BÌNH LUẬN ===== */}
      <section className="comments-section">
        <h2 className="comments-title">Bình luận ({comments.length})</h2>

        {/* Form gửi bình luận */}
        {isLoggedIn ? (
          <form className="comment-form" onSubmit={handleSubmitComment}>
            <textarea
              className="comment-textarea"
              placeholder="Viết bình luận của bạn..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={4}
            />
            {commentError && <p className="comment-error">{commentError}</p>}
            <button
              type="submit"
              className="comment-submit-btn"
              disabled={commentLoading}
            >
              {commentLoading ? 'Đang gửi...' : 'Gửi bình luận'}
            </button>
          </form>
        ) : (
          <div className="comment-login-prompt">
            <p>
              Bạn cần{' '}
              <Link to="/login" state={{ from: `/post/${id}` }}>đăng nhập</Link>
              {' '}để bình luận.
            </p>
          </div>
        )}

        {/* Danh sách bình luận */}
        <div className="comments-list">
          {comments.length === 0 ? (
            <p className="no-comments">Chưa có bình luận nào. Hãy là người đầu tiên!</p>
          ) : (
            comments.map((comment) => (
              <div key={comment._id} className="comment-item">
                <div className="comment-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span className="comment-author">
                      {comment.userId?.username || 'Ẩn danh'}
                    </span>
                    <span className="comment-date">
                      {new Date(comment.createdAt).toLocaleString('vi-VN')}
                    </span>
                  </div>
                  {isAdmin && (
                    <button 
                      onClick={() => handleDeleteComment(comment._id)} 
                      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', padding: '0 5px' }}
                      title="Xóa bình luận"
                    >
                      🗑️
                    </button>
                  )}
                </div>
                <p className="comment-content">{comment.content}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}

export default PostDetail;