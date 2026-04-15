import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(''); // Thêm biến để báo thành công
  
  const navigate = useNavigate();

  // 2. HÀM XỬ LÝ KHI BẤM NÚT "ĐĂNG KÝ"
  const handleRegister = async (e) => {
    e.preventDefault(); 
    setError('');
    setSuccess('');

    try {
      // Gói thông tin lại và ném lên Backend
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Đăng ký thành công thì báo xanh
        setSuccess('Tạo tài khoản thành công! Đang chuyển đến trang đăng nhập...');
        
        // Đợi 2 giây cho người dùng đọc dòng chữ thành công, rồi tự động đá sang trang Login
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        // Lỗi (ví dụ: trùng tên, trùng email) thì báo đỏ
        setError(data.message);
      }
    } catch (err) {
      setError('Lỗi kết nối máy chủ. Kiểm tra lại Backend!');
    }
  };

  // 3. GIAO DIỆN (Giống hệt Login nhưng có thêm ô Email)
  return (
    <div style={{ maxWidth: '350px', margin: '80px auto', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Tạo Tài Khoản Admin</h2>

      {/* Hiển thị lỗi (Màu đỏ) */}
      {error && (
        <div style={{ padding: '10px', backgroundColor: '#ffeaea', color: 'red', marginBottom: '15px', borderRadius: '5px' }}>
          {error}
        </div>
      )}

      {/* Hiển thị thành công (Màu xanh) */}
      {success && (
        <div style={{ padding: '10px', backgroundColor: '#eaffea', color: 'green', marginBottom: '15px', borderRadius: '5px' }}>
          {success}
        </div>
      )}

      <form onSubmit={handleRegister}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Tên đăng nhập</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
            required
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
            required
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Mật khẩu</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
            required
            minLength="3" // Bắt buộc pass phải từ 3 ký tự trở lên
          />
        </div>

        <button 
          type="submit" 
          style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          Đăng Ký
        </button>
      </form>

      <p style={{ marginTop: '20px', textAlign: 'center' }}>
        Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
      </p>
    </div>
  );
}

export default Register;