const jwt = require('jsonwebtoken');
const JWT_SECRET = 'PL2026'; // Chìa khóa này phải khớp với JWT_SECRET trong route đăng nhập

const adminMiddleware = (req, res, next) => {
  // 1. Lấy mã thông báo
  const token = req.header('Authorization');

  // 2. Kiểm tra nếu không có mã
  if (!token) {
    return res.status(401).json({ message: 'Không tìm thấy thẻ xác thực!' });
  }

  try {
    // 3. Giải mã thẻ
    const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET);
    
    // 4. Kiểm tra quyền Admin
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Bạn không có quyền thực hiện hành động này. Yêu cầu quyền Admin!' });
    }

    // 5. Nếu hợp lệ, lưu thông tin và cho đi tiếp
    req.userId = decoded.userId; 
    req.userRole = decoded.role;
    next(); 
  } catch (error) {
    res.status(401).json({ message: 'Thẻ xác thực không hợp lệ hoặc đã hết hạn!' });
  }
};

module.exports = adminMiddleware;
