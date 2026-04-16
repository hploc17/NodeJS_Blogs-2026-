import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); 
    setError(''); // Xóa lỗi cũ đi trước khi thử lại

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Cất thẻ Token vào két sắt của trình duyệt
        localStorage.setItem('token', data.token);
        alert('Đăng nhập thành công!');
        navigate('/'); // Đá về trang chủ
      } else {
        // Nếu sai thì hiện câu chửi của Backend lên
        setError(data.message); 
      }
    } catch (err) {
      setError('Lỗi kết nối đến máy chủ. Kiểm tra lại Backend.');
    }
  };

  return (
    <div style={{ maxWidth: '350px', margin: '80px auto', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Admin Login</h2>

      {/* Vùng hiển thị lỗi */}
      {error && (
        <div style={{ padding: '10px', backgroundColor: '#ffeaea', color: 'red', marginBottom: '15px', borderRadius: '5px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Tài khoản</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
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
          />
        </div>

        <button 
          type="submit" 
          style={{ width: '100%', padding: '10px', backgroundColor: '#333', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          Đăng Nhập
        </button>
      </form>
    </div>
  );
}

export default Login;