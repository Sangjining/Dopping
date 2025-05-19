import React, { useState } from 'react';
import { FiMenu, FiSearch, FiUser, FiShoppingBag } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import DoppingLogo from '../../assets/Dopping.svg';
import styles from './Header.module.css';

const Header = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  const handleSearchClick = () => {
    setSearchOpen(prev => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && searchText.trim()) {
      console.log('🔍 검색어:', searchText);
      setSearchText('');
      setSearchOpen(false);
    }
  };

  const goTo = (path) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <>
      <header className={styles.headerContainer}>
        <button className={styles.menuButton} onClick={toggleSidebar}>
          <FiMenu/>
        </button>
        <img src={DoppingLogo} alt="Dopping 로고" className={styles.logo} />
        <div className={styles.iconGroup}>
          {isSearchOpen && (
            <div className={styles.searchModal}>
              <input
                type="text"
                className={styles.searchInput}
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="검색어 입력"
                autoFocus
              />
            </div>
          )}
          <FiSearch onClick={handleSearchClick} style={{ cursor: 'pointer' }} />
          <FiShoppingBag onClick={() => goTo('/cart')} style={{ cursor: 'pointer' }} />
          <FiUser onClick={() => goTo('/mypage')} style={{ cursor: 'pointer' }} />
        </div>
      </header>

      <div className={`${styles.sidebar} ${isSidebarOpen ? styles.open : ''}`}>
        <div>
          <h2 className={styles.menuTitle}>메뉴</h2>
          <nav>
            <ul className={styles.menuList}>
              <li className={styles.menuItem} onClick={() => goTo('/')}>홈</li>
              <li className={styles.menuItem} onClick={() => goTo('/mypage')}>내 정보</li>
              <li className={styles.menuItem} onClick={() => goTo('/cart')}>장바구니</li>
            </ul>
          </nav>
        </div>
        <div>
          <button className={styles.logoutButton} onClick={() => alert('로그아웃 기능은 나중에 구현됩니다')}>
            로그아웃
          </button>
        </div>
      </div>

      <div className={isSidebarOpen ? styles.overlay : ''} onClick={closeSidebar} />
    </>
  );
};

export default Header;