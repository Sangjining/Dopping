import React, { useState } from 'react';
import Header from '../../container/header/Header'; // 헤더 컴포넌트 가져오기
import DoppingLogo from '../../assets/Dopping.svg'; // 도핑 로고

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    id: '', // 아이디
    password: '', // 비밀번호
    confirmPassword: '', // 비밀번호 확인
    username: '', // 사용자 이름
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }
    console.log('회원가입 데이터:', formData);
    // 여기서 실제 API를 호출하여 회원가입 처리를 해야 합니다.
  };

  const handleCheckId = () => {
    alert('아이디 중복 확인!'); // 중복 확인 로직 추가 필요
  };

  return (
    <div style={styles.container}>
      <Header /> {/* 헤더 컴포넌트 추가 */}

      <div style={styles.formContainer}>
        <img src={DoppingLogo} alt="Dopping 로고" style={styles.logo} /> {/* 로고 추가 */}

        <h2 style={styles.title}>회원가입</h2> {/* 제목을 오른쪽 정렬로 배치 */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* 아이디 입력창과 중복확인 버튼을 하나의 컨테이너로 묶기 */}
          <div style={styles.inputGroup}>
            <input
              type="text"
              name="id"
              placeholder="아이디"
              value={formData.id}
              onChange={handleChange}
              style={styles.inputId}  // 아이디 입력창만 다른 크기
            />
            <button type="button" onClick={handleCheckId} style={styles.checkButton}>중복 확인</button>
          </div>
          <input
            type="password"
            name="password"
            placeholder="비밀번호"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}  // 비밀번호 입력창
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="비밀번호 확인"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={styles.input}  // 비밀번호 확인 입력창
          />
          <input
            type="text"
            name="username"
            placeholder="사용자 이름"
            value={formData.username}
            onChange={handleChange}
            style={styles.input}  // 사용자 이름 입력창
          />
          <button type="submit" style={styles.button}>회원가입</button>
        </form>
      </div>
    </div>
  );
};


const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    flexDirection: 'column',
    padding: '0 20px',
    backgroundColor: '#fff',
  },
  formContainer: {
    width: '100%',
    maxWidth: '400px',
    padding: '20px',
    borderRadius: '8px',
  },
  logo: {
    display: 'block',
    marginBottom: '20px', 
    width: '150px', 
    height: 'auto',
    textAlign: 'center', 
  },
  title: {
    textAlign: 'right', 
    fontSize: '18px', 
    marginBottom: '20px',
    color: '#333', 
    marginRight: '10px', 
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  inputGroup: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    gap: '10px', 
  },
  inputId: {
    padding: '12px',
    fontSize: '16px',
    borderRadius: '10px',
    border: '1px solid #ddd',
    width: '70%', 
    height: '45px', 
    boxSizing: 'border-box',
  },
  input: {
    padding: '12px',
    fontSize: '16px',
    borderRadius: '10px',
    border: '1px solid #ddd',
    width: '100%', 
    height: '45px', 
    boxSizing: 'border-box',
  },
  checkButton: {
    padding: '12px 20px',
    fontSize: '16px',
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    width: '30%', 
    height: '45px', 
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    padding: '12px 20px',
    fontSize: '16px',
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    width: '100%', 
    height: '45px', 
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'background-color 0.3s', 
  },
};

export default SignUpPage;
