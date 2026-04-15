const express = require('express');
const router = express.Router();
const User = require('../models/Users'); // Gọi Model User để chọc vào Database
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = 'PL2026'; // Chìa khóa bí mật để tạo thẻ

// ==========================================
// API ĐĂNG NHẬP
// ==========================================
router.post('/api/login', async (req, res) => {
    try {
        // 1. Lấy tài khoản và mật khẩu người dùng gõ vào
        const { username, password } = req.body;

        // 2. Vào Database tìm xem có cái tên này không
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: 'Tài khoản không tồn tại!' });
        }

        // 3. Nếu có tài khoản, lấy mật khẩu họ gõ đem đi so sánh với mật khẩu đã mã hóa trong DB
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(401).json({ message: 'Sai mật khẩu rồi!' });
        }

        // 4. Mọi thứ OK -> In ra một cái thẻ Token có giá trị 1 ngày
        const token = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });

        // 5. Trả thẻ này về cho Frontend (React)
        res.status(200).json({
            message: 'Đăng nhập thành công',
            token: token,
            username: user.username
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Lỗi Server rồi" });
    }
});

// ==========================================
// API ĐĂNG KÝ (Chạy 1 lần trên Postman để tạo Admin)
// ==========================================
router.post('/api/register', async (req, res) => {
    try {
        const { username, password, email } = req.body;
        // Băm nát mật khẩu ra trước khi lưu để hacker không đọc được
        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({ username, email, password: hashedPassword, role: 'admin' });
        res.status(201).json({ message: 'Tạo tài khoản Admin thành công!' });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi tạo tài khoản (Có thể trùng tên)' });
    }
});


module.exports = router;