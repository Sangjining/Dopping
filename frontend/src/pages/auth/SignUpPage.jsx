import React, { useState } from 'react';
import DoppingLogo from '../../assets/Dopping.svg';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../../store/userStore';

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

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div style={{ width: 360, padding: 24 }}>
        <img src={DoppingLogo} alt="Dopping 로고" style={{ width: 150, marginBottom: 24 }} />
        <h2 style={{ textAlign: 'center', fontSize: '1.2rem' }}>회원가입</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            type="text"
            name="id"
            placeholder="아이디"
            value={formData.id}
            onChange={handleChange}
            style={{ padding: 12, fontSize: '1.2rem', borderRadius: 5, border: '1px solid #ccc' }}
          />
          <input
            type="password"
            name="password"
            placeholder="비밀번호"
            value={formData.password}
            onChange={handleChange}
            style={{ padding: 12, fontSize: '1.2rem', borderRadius: 5, border: '1px solid #ccc' }}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="비밀번호 확인"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={{ padding: 12, fontSize: '1.2rem', borderRadius: 5, border: '1px solid #ccc' }}
          />
          <input
            type="text"
            name="username"
            placeholder="사용자 이름"
            value={formData.username}
            onChange={handleChange}
            style={{ padding: 12, fontSize: '1.2rem', borderRadius: 5, border: '1px solid #ccc' }}
          />
          <button
            type="submit"
            style={{
              padding: 12,
              fontSize: '1.2rem',
              background: 'black',
              color: 'white',
              border: 'none',
              borderRadius: 5,
            }}
          >
            회원가입
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;
