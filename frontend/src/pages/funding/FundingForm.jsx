import React, { useState } from 'react';
import styles from './FundingCreate.module.css';
import { useNavigate } from 'react-router-dom';

const FundingForm = () => {
  const [title, setTitle] = useState('');
  const [goalAmount, setGoalAmount] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const fundingData = {
    title,
    goalAmount: parseInt(goalAmount),
    image, // 지금은 파일 객체
    creator: '현재로그인유저', // 로그인 유저로 대체
    status: 'pending',
  };

  console.log('📦 제출된 펀딩 데이터:', fundingData);
  alert('프로젝트를 등록하였습니다!');
  alert('관리자가 검토 후 등록 처리됩니다.');
  navigate('/'); // ✅ 제출 후 메인으로 이동
};

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <label className={styles.label}>
        프로젝트 제목
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={styles.input}
          required
        />
      </label>

      <label className={styles.label}>
        목표 금액 (원)
        <input
          type="number"
          value={goalAmount}
          onChange={(e) => setGoalAmount(e.target.value)}
          className={styles.input}
          required
        />
      </label>

      <label className={styles.label}>
        썸네일 이미지
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className={styles.input}
        />
      </label>

      {imagePreview && (
        <div className={styles.preview}>
          <img src={imagePreview} alt="미리보기" className={styles.image} />
        </div>
      )}

      <button type="submit" className={styles.button}>
        제출하기
      </button>
    </form>
  );
};

export default FundingForm;
