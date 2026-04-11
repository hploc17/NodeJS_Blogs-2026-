import React from 'react';
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Search from './components/Search';
import Home from './pages/Home';
import PostDetail from './pages/PostDetails';
import SearchResults from './pages/SearchResults';
import Login from './pages/Login';
import Register from './pages/Register';
function App() {
  // Tạo 1 state để biết thanh search đang mở hay đóng
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  return (
    <>
      {/* Truyền trạng thái và hàm đóng cho component Search */}
      <Search isSearchOpen={isSearchOpen} closeSearch={() => setIsSearchOpen(false)} />
      <div className="container">
        {/* Truyền hàm mở cho component Header */}
        <Header openSearch={() => setIsSearchOpen(true)} />
        <main className="main">
          <Routes>
            <Route path="/posts/search" element={<SearchResults />} />
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<PostDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;