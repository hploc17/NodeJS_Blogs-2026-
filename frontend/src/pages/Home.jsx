import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  // BƯỚC QUAN TRỌNG: Khởi tạo mảng rỗng để không bị lẫn dữ liệu giả
  const [posts, setPosts] = useState([]);
  const [nextPage, setNextPage] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Hãy chắc chắn port 5000 là port Backend của bạn đang chạy
        const response = await fetch('http://localhost:5000/posts');
        const result = await response.json();

        console.log("Dữ liệu từ DB:", result.data); // Kiểm tra log để xem đủ 3 bài chưa
        setPosts(result.data);
        setNextPage(result.nextPage);
      } catch (error) {
        console.error("Lỗi kết nối API:", error);
      }
    };
    fetchPosts();
  }, []);

  return (
    <>
      <div className="author">
        <h1 className="author__heading">Hi, I am Phuoc Loc.</h1>
        <p className="author__body">Web developer and content creator.</p>
      </div>

      <img src="/img/hero-image.webp" alt="hero" className="hero-image" width="981" height="528" />

      <section className="articles">
        <h2 className="articles__heading">Latest Posts</h2>

        <ul className="article-ul">
          {posts.map(post => {
            // Dùng cách này để đảm bảo chắc chắn lấy được ID dù Backend trả về '_id' hay 'id'
            const postId = post._id || post.id;

            return (
              <li key={postId}>
                {/* Sửa lại thành /post/ thay vì /posts/ */}
                <Link to={`/post/${postId}`}>
                  <span>{post.title}</span>
                  <span className="article-list__date">{new Date(post.createdAt).toDateString()}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {nextPage && (
          <Link to={`/?page=${nextPage}`} className="pagination">&lt; View Older Posts</Link>
        )}
      </section>
    </>
  );
}

export default Home;