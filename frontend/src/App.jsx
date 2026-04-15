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
import Admin from './pages/admin'

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      {/* 1. Header nằm trong container riêng trên cùng */}
      <div className="container">
        <Header openSearch={() => setIsSearchOpen(!isSearchOpen)} />
      </div>

      {/* 2. Thanh Search nằm ở giữa, tràn viền màn hình */}
      <Search isSearchOpen={isSearchOpen} closeSearch={() => setIsSearchOpen(false)} />
      
      {/* 3. Phần thân (Main) và Footer bị đẩy xuống dưới */}
      <div className="container">
        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<PostDetail />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;

