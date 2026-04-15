const express = require('express');
const router = express.Router();
const Post = require('../models/Post'); 
const authMiddleware = require('../middleware/authMiddleware');

// ==========================================
// 1. API THÊM BÀI VIẾT (POST)
// ==========================================
router.post('/api/add-post', authMiddleware, async (req, res) => {
  try {
    const { title, body, category } = req.body;
    const newPost = await Post.create({ title, body, category });
    res.status(201).json({ message: 'Đăng bài thành công!', post: newPost });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi lưu bài viết vào Database' });
  }
});

// ==========================================
// 2. API SỬA BÀI VIẾT (PUT)
// ==========================================
router.put('/api/edit-post/:id', authMiddleware, async (req, res) => {
  try {
    const { title, body, category } = req.body;
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id, 
      { title, body, category },
      { new: true }
    );
    res.json({ message: 'Cập nhật thành công!', post: updatedPost });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi sửa bài viết' });
  }
});

// ==========================================
// 3. API XÓA BÀI VIẾT (DELETE)
// ==========================================
router.delete('/api/delete-post/:id', authMiddleware, async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Đã xóa bài viết vĩnh viễn!' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi khi xóa bài viết' });
  }
});

module.exports = router;