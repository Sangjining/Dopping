import React, { useState, useEffect } from 'react';
import DoppingLogo from '../../assets/Dopping.svg';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../../store/userStore';

const SignInPage = () => {
  const [formData, setFormData] = useState({ userId: '', password: '' });
  const [loading, setLoading] = useState(true); // 유저 로딩 상태
  const { signIn, fetchUsers } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    const loadUsers = async () => {
      await fetchUsers(); // 유저 데이터 불러오기
      setLoading(false);  // 로딩 완료 후 로그인 가능
    };
    loadUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) {
      alert('유저 정보를 불러오는 중입니다. 잠시만 기다려주세요.');
      return;
    }

    const result = signIn(formData);
    if (!result.success) {
      alert(result.message);
      return;
    }

    alert(`환영합니다, ${result.user.nickname}님!`);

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
            name="userId"
            placeholder="아이디"
            value={formData.userId}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="비밀번호"
            value={formData.password}
            onChange={handleChange}
          />
          <button type="submit">로그인</button>
        </form>
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <span onClick={goToSignUp} style={{ color: '#999', fontSize: 13, cursor: 'pointer' }}>
            아이디가 없으신가요?
          </span>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
