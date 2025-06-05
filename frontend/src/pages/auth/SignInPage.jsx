import React, { useState, useEffect } from 'react';
import DoppingLogo from '../../assets/Dopping.svg';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../../store/userStore';

const SignInPage = () => {
  const [formData, setFormData] = useState({ id: '', password: '' });
  const { signIn, fetchUsers } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = signIn(formData);
    if (!result.success) {
      alert(result.message);
      return;
    }
    alert(`환영합니다, ${result.user.username}님!`);
    if (result.user.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/mypage');
    }
  };

  const goToSignUp = () => {
    navigate('/signup');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div style={{ width: 360, padding: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img src={DoppingLogo} alt="도핑 로고" style={{ width: 150, marginBottom: 24 }} />
          <h2 style={{ textAlign: 'center', fontSize: '1.2rem' }}>로그인</h2>
        </div>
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
            로그인
          </button>
        </form>
        <button
  onClick={goToSignUp}
  style={{
    marginTop: 12,
    background: 'transparent',
    border: 'none',
    color: '#888',          // ✅ 회색
    opacity: 0.8,           // ✅ 흐릿하게
    cursor: 'pointer',
    fontSize: '1rem',
  }}
>
  아이디가 없으신가요?
</button>
      </div>
    </div>
  );
};

export default SignInPage;
