const express = require('express');
const router = express.Router();
const Post = require('../models/Post'); 

// API GET: Lấy danh sách bài viết
router.get('/posts', async (req, res) => {
  try {
    let perPage = 10;
    let page = req.query.page || 1;

    const data = await Post.aggregate([ { $sort: { createdAt: -1 } } ])
      .skip(perPage * page - perPage)
      .limit(perPage)
      .exec();

    const count = await Post.countDocuments({});
    const nextPage = parseInt(page) + 1;
    const hasNextPage = nextPage <= Math.ceil(count / perPage);

    res.status(200).json({
      data,
      current: page,
      nextPage: hasNextPage ? nextPage : null
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// API GET: Lấy chi tiết 1 bài viết theo ID
router.get('/posts/:id', async (req, res) => {
  try {
    let slug = req.params.id; 
    const data = await Post.findById({ _id: slug });
    
    if (!data) {
      return res.status(404).json({ message: "Không tìm thấy bài viết!" });
    }

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi Server" });
  }
});

// API POST: Tìm kiếm bài viết
router.post('/posts/search', async (req, res) => {
  try {
    let searchTerm = req.body.searchTerm;
    
    // Loại bỏ các ký tự đặc biệt để tránh lỗi truy vấn database
    const searchNoSpecialChar = searchTerm.replace(/[^a-zA-Z0-9 ]/g, "");

    // Tìm kiếm trong cả tiêu đề (title) VÀ nội dung (body)
    const data = await Post.find({
      $or: [
        { title: { $regex: new RegExp(searchNoSpecialChar, 'i') }}
        // { body: { $regex: new RegExp(searchNoSpecialChar, 'i') }}
      ]
    });

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi tìm kiếm" });
  }
});

// Bắt buộc phải export router ra để app.js có thể dùng được
module.exports = router;