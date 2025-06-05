import React, { useState } from 'react';
import DoppingLogo from '../../assets/Dopping.svg';
import useUserStore from '../../store/userStore';
import { useNavigate } from 'react-router-dom';

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    id: '',
    password: '',
    confirmPassword: '',
    username: '',
  });

  const { signUp } = useUserStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    const result = signUp({
      id: formData.id,
      password: formData.password,
      username: formData.username,
    });

    if (!result.success) {
      alert(result.message);
      return;
    }

    alert('회원가입 완료! 로그인해주세요.');
    navigate('/signin');
  };

  const handleCheckId = () => {
    alert('아이디 중복 확인 기능은 회원가입 시 자동 처리됩니다.');
  };

  return (
    <div style={styles.container}>
      <div style={styles.formContainer}>
        <img src={DoppingLogo} alt="Dopping 로고" style={styles.logo} />
        <h2 style={styles.title}>회원가입</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <input
              type="text"
              name="id"
              placeholder="아이디"
              value={formData.id}
              onChange={handleChange}
              style={styles.inputId}
            />
            <button type="button" onClick={handleCheckId} style={styles.checkButton}>중복 확인</button>
          </div>
          <input
            type="password"
            name="password"
            placeholder="비밀번호"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="비밀번호 확인"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            type="text"
            name="username"
            placeholder="사용자 이름"
            value={formData.username}
            onChange={handleChange}
            style={styles.input}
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

