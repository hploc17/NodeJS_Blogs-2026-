const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const postRouter = require('./route/postRouter')

dotenv.config();
connectDB();

const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use('/', postRouter);
// Cấu hình các Routes
app.use('/', require('./route/auth'));      // API Đăng nhập / Đăng ký
app.use('/', require('./route/postAdmin')); // DÒNG MỚI THÊM VÀO: API Thêm/Sửa/Xóa của Admin
app.use('/', require('./route/comment'));


app.get("/", (req, res) => {
  res.send("API is running...");
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
})