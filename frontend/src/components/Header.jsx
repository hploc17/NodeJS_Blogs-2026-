import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header({ openSearch }) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Kiểm tra xem trong trình duyệt có thẻ token không
  const token = localStorage.getItem('token'); 

  // Hàm xử lý Đăng xuất
  const handleLogout = () => {
    localStorage.removeItem('token'); // Đốt bỏ thẻ VIP
    setIsUserMenuOpen(false); // Đóng menu
    navigate('/login'); // Đá về trang đăng nhập
  };

  return (
    <header className="header">
      <div className="header__logo">
        <Link to="/">NodeJs</Link>
      </div>

      <nav className="header__nav">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      <div className="header__button-group">
        <button className="searchBtn" aria-expanded="false" onClick={openSearch}>
          Search
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.79167 13.4583C10.9213 13.4583 13.4583 10.9213 13.4583 7.79167C13.4583 4.66205 10.9213 2.125 7.79167 2.125C4.66205 2.125 2.125 4.66205 2.125 7.79167C2.125 10.9213 4.66205 13.4583 7.79167 13.4583Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14.875 14.875L11.7938 11.7938" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="user-menu-container" onMouseLeave={() => setIsUserMenuOpen(false)}>
          <button 
            className="user-icon-btn"
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} 
            aria-label="User Menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>

          {isUserMenuOpen && (
            <div className="user-dropdown">
              {/* NẾU CÓ TOKEN (ĐÃ LOG IN) -> HIỆN DASHBOARD VÀ LOGOUT */}
              {token ? (
                <>
                  <Link to="/admin" className="user-dropdown-link" onClick={() => setIsUserMenuOpen(false)}>
                    Dashboard
                  </Link>
                  <button 
                    onClick={handleLogout} 
                    className="user-dropdown-link" 
                    style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', width: '100%', fontSize: '1rem', fontFamily: 'inherit' }}
                  >
                    Đăng xuất
                  </button>
                </>
              ) : (
                /* NẾU CHƯA CÓ TOKEN -> HIỆN LOGIN VÀ SIGNUP */
                <>
                  <Link to="/login" className="user-dropdown-link" onClick={() => setIsUserMenuOpen(false)}>
                    Login
                  </Link>
                  <Link to="/register" className="user-dropdown-link" onClick={() => setIsUserMenuOpen(false)}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;