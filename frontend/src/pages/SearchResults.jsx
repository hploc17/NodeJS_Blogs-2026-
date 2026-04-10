import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

function SearchResults() {
  const [posts, setPosts] = useState([]);
  const location = useLocation();

  // Lấy chữ đằng sau biến ?q= trên URL
  const searchParams = new URLSearchParams(location.search);
  const searchTerm = searchParams.get('q');

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const response = await fetch('http://localhost:5000/posts/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ searchTerm: searchTerm }), // Bọc từ khóa gửi cho Backend
        });
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Lỗi khi tìm kiếm:", error);
      }
    };

    if (searchTerm) {
      fetchSearchResults();
    }
  }, [searchTerm]);

  return (
    <section className="articles">
      <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>
        Kết quả tìm kiếm cho: "{searchTerm}"
      </h1>

      {posts.length > 0 ? (
        <ul className="article-ul">
          {posts.map(post => {
            const postId = post._id || post.id;
            return (
              <li key={postId}>
                <Link to={`/post/${postId}`}>
                  <span>{post.title}</span>
                  <span className="article-list__date">{new Date(post.createdAt).toDateString()}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>Không tìm thấy bài viết nào phù hợp với từ khóa này.</p>
      )}
    </section>
  );
}

export default SearchResults;