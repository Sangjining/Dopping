import React from 'react';
import Header from '../../container/header/Header';
import Footer from '../../container/footer/Footer';
import DoppingLogo from '../../assets/Dopping.svg';

const MyPage = () => {
  const user = {
    name: '홍길동',
    id: 'gildong123',
    joinedAt: '2024-12-01',
  };

  return (
    <div style={styles.container}>
      <Header />

      <div style={styles.card}>
        <div style={styles.titleRow}>
          <img src={DoppingLogo} alt="로고" style={styles.logo} />
          <h2 style={styles.title}>마이페이지</h2>
        </div>

        <div style={styles.infoBox}>
          <div style={styles.infoItem}>
            <span style={styles.label}>이름</span>
            <span style={styles.value}>{user.name}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.label}>아이디</span>
            <span style={styles.value}>{user.id}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.label}>가입일</span>
            <span style={styles.value}>{user.joinedAt}</span>
          </div>
        </div>

        <div style={styles.buttonRow}>
          <button style={styles.button} onClick={() => alert('회원정보 수정')}>
            회원정보 수정
          </button>
          <button style={styles.button} onClick={() => alert('주문내역 보기')}>
            주문내역 보기
          </button>
          <button style={styles.button} onClick={() => alert('장바구니 이동')}>
            장바구니
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    paddingTop: '60px',
    paddingBottom: '120px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    boxSizing: 'border-box',
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  logo: {
    height: '48px',
    objectFit: 'contain',
  },
  title: {
    fontSize: '20px',
    fontWeight: '600',
    margin: 0,
  },
  infoBox: {
    borderTop: '1px solid #eee',
    borderBottom: '1px solid #eee',
    padding: '16px 0',
    marginBottom: '20px',
  },
  infoItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px 0',
    fontSize: '15px',
  },
  label: {
    color: '#666',
    fontWeight: '500',
  },
  value: {
    color: '#222',
    fontWeight: '400',
  },
  buttonRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  button: {
    height: '44px',
    fontSize: '15px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    backgroundColor: '#000',
    color: '#fff',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
  },
};

export default MyPage;
