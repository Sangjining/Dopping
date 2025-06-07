import React, { useState } from 'react';
import DoppingLogo from '../../assets/Dopping.svg';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../../store/userStore';

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    userId: '',
    password: '',
    confirmPassword: '',
    nickname: '',
    email: '',
    phone: '',
    birth: '',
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
      userId: formData.userId,
      password: formData.password,
      nickname: formData.nickname,
      email: formData.email,
      phone: formData.phone,
      birth: formData.birth,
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
          <input type="text" name="userId" placeholder="아이디" value={formData.userId} onChange={handleChange} />
          <input type="password" name="password" placeholder="비밀번호" value={formData.password} onChange={handleChange} />
          <input type="password" name="confirmPassword" placeholder="비밀번호 확인" value={formData.confirmPassword} onChange={handleChange} />
          <input type="text" name="nickname" placeholder="닉네임" value={formData.nickname} onChange={handleChange} />
          <input type="email" name="email" placeholder="이메일" value={formData.email} onChange={handleChange} />
          <input type="text" name="phone" placeholder="전화번호" value={formData.phone} onChange={handleChange} />
          <input type="date" name="birth" placeholder="생년월일" value={formData.birth} onChange={handleChange} />
          <button type="submit">회원가입</button>
        </form>
      </div>
    </div>
  );
};

export default SignUpPage;

