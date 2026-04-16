const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// 1. LẤY TẤT CẢ BÌNH LUẬN CỦA MỘT BÀI VIẾT
// Không cần đăng nhập vẫn xem được bình luận
router.get('/posts/:id/comments', async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.id })
      .populate('userId', 'username') // Lấy tên người dùng từ bảng User
      .sort({ createdAt: -1 }); // Bình luận mới nhất lên đầu
    res.json({ data: comments }); // ✅ Sửa lỗi thiếu dấu ngoặc nhọn
  } catch (error) {
    res.status(500).json({ message: "Lỗi lấy bình luận" });
  }
});

// 2. ĐĂNG BÌNH LUẬN MỚI (Cần đăng nhập)
router.post('/posts/:id/comments', authMiddleware, async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || content.trim() === '') {
      return res.status(400).json({ message: "Nội dung bình luận không được để trống" });
    }

    const newComment = await Comment.create({
      content,
      postId: req.params.id,
      userId: req.userId, // Lấy ID người dùng từ thẻ JWT sau khi qua Middleware
      isApproved: true
    });

    // Trả về comment kèm thông tin user để hiển thị ngay
    const populatedComment = await newComment.populate('userId', 'username');
    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi đăng bình luận" });
  }
});
// 3. XÓA BÌNH LUẬN (Chỉ Admin mới có quyền)
router.delete('/comments/:id', adminMiddleware, async (req, res) => {
  try {
    const deletedComment = await Comment.findByIdAndDelete(req.params.id);
    
    if (!deletedComment) {
      return res.status(404).json({ message: "Không tìm thấy bình luận để xóa" });
    }

    res.status(200).json({ message: "Đã xóa bình luận thành công" });
  } catch (error) {
    console.error("Lỗi xóa bình luận:", error);
    res.status(500).json({ message: "Lỗi hệ thống khi xóa bình luận" });
  }
});

module.exports = router;