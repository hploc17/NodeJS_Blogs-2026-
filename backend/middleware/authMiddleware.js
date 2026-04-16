const jwt = require('jsonwebtoken');
const JWT_SECRET = 'PL2026'; // Chìa khóa này phải giống hệt lúc bạn tạo ở file Login

const authMiddleware = (req, res, next) => {
  // 1. Lấy thẻ token từ Frontend gửi lên
  const token = req.header('Authorization');

  // 2. Không có thẻ -> Đuổi về
  if (!token) {
    return res.status(401).json({ message: 'Không có thẻ VIP. Bị từ chối truy cập!' });
  }

  try {
    // 3. Kiểm tra thẻ thật hay giả (Cắt bỏ chữ "Bearer " ở đầu để lấy đúng mã token)
    const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET);
    
    // 4. Nếu thẻ xịn, lưu ID người dùng lại và cho phép đi tiếp vào API Đăng bài
    req.userId = decoded.userId; 
    next(); 
  } catch (error) {
    res.status(401).json({ message: 'Thẻ VIP giả hoặc đã hết hạn!' });
  }
};

module.exports = authMiddleware;