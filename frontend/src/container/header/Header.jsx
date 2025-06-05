// 일단 헤더랑 사이드바랑 항상 같이 있는거같아서 그냥 고정형으로 만들었습니다 이것도 의견있으시면 피드백 주세요.
// 장바구니 , 마이페이지는 라우팅 연결해둔 이름 보고 개발 하시면 됩니다.
import React, { useState } from 'react';
import { FiMenu, FiSearch, FiUser, FiShoppingBag } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import DoppingLogo from '../../assets/Dopping.svg';
import styles from './Header.module.css'
import styles from './Header.module.css';

const Header = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  const handleSearchClick = () => setSearchOpen(prev => !prev);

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

  const handleMyPageClick = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      goTo('/mypage');
    } else {
      goTo('/signin');
    }
  };

  return (
    <>
    <header className={styles.headerContainer}>
  <button className={styles.menuButton} onClick={toggleSidebar}>
    <FiMenu />
  </button>
  <img src={DoppingLogo} alt="Dopping 로고" className={styles.logo} />
  <div className={styles.iconGroup}>
    {isSearchOpen && (
      <div className={styles.searchModal}>
        <input
          type="text"
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="검색어 입력"
          className={styles.searchInput}
          autoFocus
        />
      </div>
    )}
    <FiSearch onClick={handleSearchClick} style={{ cursor: 'pointer' }} />
    <FiShoppingBag onClick={() => goTo('/cart')} style={{ cursor: 'pointer' }} />
    <FiUser onClick={handleMyPageClick} style={{ cursor: 'pointer' }} />
  </div>
</header>

<div className={`${styles.sidebar} ${isSidebarOpen ? styles.open : ''}`}>
  <div>
    <h2 className={styles.menuTitle}>메뉴</h2>
    <nav>
      <ul className={styles.menuList}>
        <li className={styles.menuItem} onClick={() => goTo('/')}>홈</li>
        <li className={styles.menuItem} onClick={handleMyPageClick}>내 정보</li>
        <li className={styles.menuItem} onClick={() => goTo('/cart')}>장바구니</li>
        <li className={styles.menuItem} onClick={() => goTo('/signin')}>로그인</li>
        <li className={styles.menuItem} onClick={() => goTo('/signup')}>회원가입</li>
        <li className={styles.menuItem} onClick={() => goTo('/category')}>상의</li>
      </ul>
    </nav>
  </div>
  <div>
    <button
      className={styles.logoutButton}
      onClick={() => alert('로그아웃 기능은 나중에 구현됩니다')}
    >
      로그아웃
    </button>
  </div>
</div>
<div className={`${styles.sidebar} ${isSidebarOpen ? styles.open : ''}`}>
  <div>
    <h2 className={styles.menuTitle}>메뉴</h2>
    <nav>
      <ul className={styles.menuList}>
        <li className={styles.menuItem} onClick={() => goTo('/')}>홈</li>
        <li className={styles.menuItem} onClick={() => goTo('/mypage')}>내 정보</li>
        <li className={styles.menuItem} onClick={() => goTo('/cart')}>장바구니</li>
        <li className={styles.menuItem} onClick={() => goTo('/signin')}>로그인</li>
        <li className={styles.menuItem} onClick={() => goTo('/signup')}>회원가입</li>
        <li className={styles.menuItem} onClick={() => goTo('/group purchase')}>공동구매</li>
        <li className={styles.menuItem} onClick={() => goTo('/best')}>BEST</li>
        <li className={styles.menuItem} onClick={() => goTo('/category')}>카테고리</li>
      </ul>
    </nav>
  </div>
  <div>
    <button
      className={styles.logoutButton}
      onClick={() => alert('로그아웃 기능은 나중에 구현됩니다')}
    >
      로그아웃
    </button>
  </div>
</div>

<div
  className={styles.overlay}
  style={{ display: isSidebarOpen ? 'block' : 'none' }}
  onClick={closeSidebar}
/>
</>
      
  );
};

export default Header;