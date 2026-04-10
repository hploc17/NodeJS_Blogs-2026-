import React ,{useState,useEffect,useNavigate} from 'react';

function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault(); // Ngăn trình duyệt load lại trang
    if (searchTerm.trim() !== '') {
      // Chuyển hướng sang trang kết quả
      navigate(`/search?q=${searchTerm}`);
      closeSearch(); // Đóng thanh search lại
      setSearchTerm(''); // Xóa trắng ô input
    }
  };
  return (
    // Nếu isSearchOpen = true thì thêm class 'open' để CSS hất nó xuống
    <div className={`searchBar ${isSearchOpen ? 'open' : ''}`}>
      <div className="container">
        <form onSubmit={handleSearchSubmit} className="search__form" role="search">
          <input
            type="search"
            aria-label="Search"
            id="searchInput"
            name="searchTerm"
            placeholder="Search the site..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>
        {/* Nút đóng */}
        <div id="searchClose" onClick={closeSearch} style={{ cursor: 'pointer' }}>Close</div>
      </div>
    </div>
  );
}

export default Search;