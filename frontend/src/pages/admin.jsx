import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css'; // Quan trọng: Import file CSS vào đây!

function Admin() {
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [body, setBody] = useState('');
  const [message, setMessage] = useState('');

  const [posts, setPosts] = useState([]); 
  const [editId, setEditId] = useState(null); 

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchPosts(); 
  }, [navigate]);

  const fetchPosts = async () => {
    try {
      const res = await fetch('http://localhost:5000/posts'); 
      const data = await res.json();
      setPosts(data.data || data); 
    } catch (err) {
      console.log("Lỗi tải danh sách bài viết");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('⏳ Đang xử lý...');
    const token = localStorage.getItem('token');

    const isEditing = editId !== null;
    const url = isEditing 
      ? `http://localhost:5000/api/edit-post/${editId}` 
      : 'http://localhost:5000/api/add-post';           
    const method = isEditing ? 'PUT' : 'POST';          

    try {
      const response = await fetch(url, {
        method: method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ title, category, body }),
      });

      if (response.ok) {
        setMessage(isEditing ? '✅ Cập nhật thành công!' : '✅ Đăng bài thành công!');
        setTitle(''); setCategory(''); setBody(''); setEditId(null);
        fetchPosts(); 
      } else {
        setMessage('❌ Có lỗi xảy ra!');
      }
    } catch (error) {
      setMessage('❌ Lỗi kết nối Backend.');
    }
  };

  const handleEditClick = (post) => {
    setTitle(post.title);
    setCategory(post.category);
    setBody(post.body);
    setEditId(post._id); 
    window.scrollTo(0, 0); 
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa bài này không?");
    if (!confirmDelete) return;

    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5000/api/delete-post/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        alert("Đã xóa bài viết!");
        fetchPosts(); 
      }
    } catch (error) {
      alert("Lỗi khi xóa bài");
    }
  };

  return (
    <div className="admin-container">
      
      {/* ===== PHẦN 1: FORM SOẠN THẢO ===== */}
      <div className="admin-form-box">
        <h2 className="admin-form-title">
          {editId ? '✏️ Chỉnh Sửa Bài Viết' : '📝 Đăng Bài Mới'}
        </h2>

        {message && (
          <div className={`admin-message ${message.includes('❌') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="admin-input-group">
            <label>Tiêu đề (*)</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required className="admin-input" />
          </div>
          
          <div className="admin-input-group">
            <label>Chuyên mục</label>
            <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="admin-input" />
          </div>
          
          <div className="admin-input-group">
            <label>Nội dung (*)</label>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} required rows="8" className="admin-input" />
          </div>
          
          <div className="admin-btn-group">
            <button type="submit" className={`admin-btn ${editId ? 'admin-btn-update' : 'admin-btn-submit'}`}>
              {editId ? 'Cập Nhật Bài Viết' : 'Đăng Bài Lên Blog'}
            </button>
            
            {editId && (
              <button type="button" onClick={() => { setEditId(null); setTitle(''); setCategory(''); setBody(''); }} className="admin-btn admin-btn-cancel">
                Hủy
              </button>
            )}
          </div>
        </form>
      </div>

      {/* ===== PHẦN 2: DANH SÁCH BÀI VIẾT ===== */}
      <div className="admin-list-section">
        <h3 className="admin-list-title">Danh sách bài viết ({posts.length})</h3>
        
        <div className="admin-post-list">
          {posts.map(post => (
            <div key={post._id} className="admin-post-item">
              
              <div className="admin-post-info">
                <h4>{post.title}</h4>
                <div className="admin-post-meta">
                  {post.category} <span>| {new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="admin-action-group">
                <button onClick={() => handleEditClick(post)} className="admin-btn-small admin-btn-edit">Sửa</button>
                <button onClick={() => handleDelete(post._id)} className="admin-btn-small admin-btn-delete">Xóa</button>
              </div>

            </div>
          ))}
          
          {posts.length === 0 && <p className="admin-empty-msg">Chưa có bài viết nào. Hãy đăng bài đầu tiên nhé!</p>}
        </div>
      </div>

    </div>
  );
}

export default Admin;