import React from 'react';
import { NavLink } from 'react-router-dom';

function Header({openSearch}) {
  return (
    <header className="header">
      {/* Thay thẻ <a> bằng NavLink và href bằng to */}
      <NavLink to="/" className="header__logo">NodeJs</NavLink>

      <nav className="header__nav">
        <ul>
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "active" : ""}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/about" 
              className={({ isActive }) => isActive ? "active" : ""}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => isActive ? "active" : ""}
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/login" 
              className={({ isActive }) => isActive ? "active" : ""}
            >
              Login
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/register" 
              className={({ isActive }) => isActive ? "active" : ""}
            >
              Sign Up
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="header__button">
        <button className="searchBtn" aria-expanded="false" onClick={openSearch}>
          Search
          {/* Lưu ý: Các thuộc tính SVG phải chuyển sang dạng camelCase */}
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.79167 13.4583C10.9213 13.4583 13.4583 10.9213 13.4583 7.79167C13.4583 4.66205 10.9213 2.125 7.79167 2.125C4.66205 2.125 2.125 4.66205 2.125 7.79167C2.125 10.9213 4.66205 13.4583 7.79167 13.4583Z" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14.875 14.875L11.7938 11.7938" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;