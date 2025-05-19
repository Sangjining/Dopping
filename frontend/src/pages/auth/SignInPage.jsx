import React, { useState } from 'react';
import Header from '../../container/header/Header';
import Footer from '../../container/footer/Footer';
import DoppingLogo from '../../assets/Dopping.svg';
import { useNavigate } from 'react-router-dom'; 

const SignInPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    id: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('로그인 데이터:', formData);
    // TODO: 로그인 API 호출 예정
  };

  const goToSignUp = () => {
    navigate('/signup');
  };

  return (
    <div style={styles.container}>
      <Header />

      <div style={styles.formContainer}>
        <div style={styles.titleRow}>
          <img
            src={DoppingLogo}
            alt="도핑 로고"
            style={styles.logo}
          />
          <h2 style={styles.title}>로그인</h2>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="id"
            placeholder="아이디"
            value={formData.id}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="password"
            name="password"
            placeholder="비밀번호"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
          />
          <button type="submit" style={styles.button}>로그인</button>
        </form>

        <div style={styles.signupSection}>
          <p style={styles.notMemberText}>회원이 아니신가요?</p>
          <button onClick={goToSignUp} style={styles.signupButton}>
            회원가입하러 가기 &gt;
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: '60px',
    paddingBottom: '120px',
    boxSizing: 'border-box',
  },
  formContainer: {
    width: '100%',
    maxWidth: '400px',
    padding: '0 20px',
    backgroundColor: 'transparent',
    boxShadow: 'none',
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    marginTop: '-20px',
    width: '100%',
  },
  title: {
    fontSize: '18px',
    margin: 0,
    flex: 1,
    textAlign: 'right',
  },
  logo: {
    height: '51px',
    width: 'auto',
    objectFit: 'contain',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  input: {
    height: '45px',
    fontSize: '16px',
    borderRadius: '10px',
    border: '1px solid #ddd',
    padding: '0 12px',
    boxSizing: 'border-box',
    width: '100%',
  },
  button: {
    height: '45px',
    fontSize: '16px',
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    boxSizing: 'border-box',
    width: '100%',
  },
  signupSection: {
    display: 'flex',
    justifyContent: 'center', // 텍스트와 버튼을 수평으로 정렬
    alignItems: 'center', // 세로로 정렬
    gap: '24px', // 텍스트와 버튼 간의 간격을 12px로 조정
    marginTop: '10px',
    paddingTop: '10px',
  },
  notMemberText: {
    color: '#888',
    fontSize: '14px',
    opacity: 0.6,
    margin: 0,
  },
  signupButton: {
    fontSize: '15px', // 폰트 크기 증가
    color: '#333',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '0',
    margin: '0',
  },
};

export default SignInPage;
