// 일단 헤더랑 사이드바랑 항상 같이 있는거같아서 그냥 고정형으로 만들었습니다 이것도 의견있으시면 피드백 주세요.
// 장바구니 , 마이페이지는 라우팅 연결해둔 이름 보고 개발 하시면 됩니다.
import React, { useState } from 'react';
import styled from 'styled-components';
import { FiMenu, FiSearch, FiUser, FiShoppingBag } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import DoppingLogo from '../../assets/Dopping.svg';
import styles from './Header.module.css'


const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background-color: white;
  padding: 0 16px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 1000;
`;

const Logo = styled.img`
  height: 32px;
  flex: 1;
  object-fit: contain;
  display: block;
  margin: 0 auto;
`;

const IconGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 22px;
  position: relative;
`;

const MenuButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
`;

const Sidebar = styled.div`
  position: fixed;
  top: 0;
  left: ${({ isOpen }) => (isOpen ? '0' : '-250px')};
  width: 250px;
  height: 100vh;
  background: #fff;
  box-shadow: 2px 0 5px rgba(0,0,0,0.1);
  transition: left 0.3s ease;
  z-index: 1500;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px 16px;
  box-sizing: border-box;
`;

const Overlay = styled.div`
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.3);
  z-index: 1400;
`;

const SearchModal = styled.div`
  position: absolute;
  top: 50px;
  right: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 10px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  z-index: 1100;
`;

const SearchInput = styled.input`
  width: 200px;
  padding: 6px 10px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
  outline: none;
`;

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
      // 나중에 실제 검색 라우팅 적용 가능
      // navigate(`/search?query=${encodeURIComponent(searchText)}`);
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
      <HeaderContainer>
        <MenuButton onClick={toggleSidebar}>
          <FiMenu />
        </MenuButton>
        <Logo src={DoppingLogo} alt="Dopping 로고" />
        <IconGroup>
          {isSearchOpen && (
            <SearchModal>
              <SearchInput
                type="text"
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="검색어 입력"
                autoFocus
              />
            </SearchModal>
          )}
          <FiSearch onClick={handleSearchClick} style={{ cursor: 'pointer' }} />
          <FiShoppingBag onClick={() => goTo('/cart')} style={{ cursor: 'pointer' }} />
          <FiUser onClick={() => goTo('/mypage')} style={{ cursor: 'pointer' }} />
        </IconGroup>
      </HeaderContainer>

      <Sidebar isOpen={isSidebarOpen}>
        <div>
          <h2 style={{ marginBottom: '24px' }}>메뉴</h2>
          <nav>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '16px', cursor: 'pointer' }} onClick={() => goTo('/')}>
                홈
              </li>
              <li style={{ marginBottom: '16px', cursor: 'pointer' }} onClick={() => goTo('/mypage')}>
                내 정보
              </li>
              <li style={{ marginBottom: '16px', cursor: 'pointer' }} onClick={() => goTo('/cart')}>
                장바구니
              </li>
            </ul>
          </nav>
        </div>
        <div>
          <li
            style={{
              listStyle: 'none',
              color: 'red',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
            onClick={() => alert('로그아웃 기능은 나중에 구현됩니다')}
            // 로그아웃 기능도 나중에 설계 해야해서 일단 알림창으로 막아뒀습니다.
          >
            로그아웃
          </li>
        </div>
      </Sidebar>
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

      <Overlay isOpen={isSidebarOpen} onClick={closeSidebar} />
    </>
  );
};

export default Header;
