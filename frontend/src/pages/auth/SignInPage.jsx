import React, { useState, useEffect } from 'react';
import DoppingLogo from '../../assets/Dopping.svg';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../../store/userStore';

const SignInPage = () => {
  const [formData, setFormData] = useState({ userId: '', password: '' });
  const [loading, setLoading] = useState(true);
  const { signIn, fetchUsers } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        await fetchUsers();
        const userList = useUserStore.getState().users;
        console.log('✅ 유저 데이터 로드 완료:', userList); // 유저 배열 확인
      } catch (err) {
        console.error('유저 데이터 로딩 실패:', err);
        alert('유저 데이터를 불러오지 못했습니다.');
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading) {
      alert('유저 정보를 불러오는 중입니다. 잠시만 기다려주세요.');
      return;
    }

    // 입력값 디버깅 출력
    console.log('🔐 입력값:', formData);

    const trimmedId = formData.userId.trim();
    const trimmedPw = formData.password.trim();
    const result = signIn({ userId: trimmedId, password: trimmedPw });

    // 로그인 결과 확인
    console.log('🟡 로그인 결과:', result);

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
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh'
    }}>
      <div style={{ width: 360, padding: 24 }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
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
            required
          />
          <input
            type="password"
            name="password"
            placeholder="비밀번호"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? '로딩 중...' : '로그인'}
          </button>
        </form>

        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <span
            onClick={goToSignUp}
            style={{ color: '#999', fontSize: 13, cursor: 'pointer' }}
          >
            아이디가 없으신가요?
          </span>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
