import React ,{useState,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';

function Search({ isSearchOpen, closeSearch }) {
const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault(); 
    if (searchTerm.trim() !== '') {
      navigate(`/search?q=${searchTerm}`);
      closeSearch(); 
      setSearchTerm(''); 
    }
  };
  return (
    <div className={`searchBar ${isSearchOpen ? 'open' : ''}`}>
      <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
        
        {/* Dùng thẻ form làm bộ khung (position relative) để chứa ô input và dấu X */}
        <form 
          onSubmit={handleSearchSubmit} 
          className="search__form" 
          role="search" 
          style={{ position: 'relative', width: '100%', maxWidth: '700px' }}
        >
          <input 
            type="search"
            aria-label="Search"
            id="searchInput"
            name="searchTerm"
            placeholder="Search the site..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 40px 12px 15px', /* padding-right: 40px để chừa chỗ trống cho dấu X không bị đè lên chữ */
              boxSizing: 'border-box',
              border: '1px solid #ccc',
              outline: 'none'
            }}
          />
          
          {/* Biểu tượng dấu X (position absolute) ghim vào góc phải */}
          <div 
            onClick={closeSearch} 
            title="Đóng tìm kiếm"
            style={{
              position: 'absolute',
              right: '12px', /* Cánh lề phải 12px */
              top: '50%',
              transform: 'translateY(-50%)', /* Kéo nó lên đúng giữa chiều dọc */
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#666'
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </div>
        </form>

      </div>
    </div>
  );
}

export default Search;