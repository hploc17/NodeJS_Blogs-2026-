import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      &copy; {new Date().getFullYear()} Raddy • Built with NodeJs & MongoDB
    </footer>
  );
}

export default Footer; // Đây chính là dòng lệnh "mở cửa" mà App.jsx đang tìm kiếm