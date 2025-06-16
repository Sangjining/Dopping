import React, { useState } from 'react';
import styles from './FundingCreate.module.css';
import { useNavigate } from 'react-router-dom';
import useFundingStore from '../../store/fundingStore';

const FundingForm = () => {
  const [title, setTitle] = useState('');
  const [goalAmount, setGoalAmount] = useState('');
  const [category, setCategory] = useState('');
  const [deadline, setDeadline] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const navigate = useNavigate();
  const addFunding = useFundingStore((state) => state.addFunding);

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const convertToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

  const handleImageChange = async (e) => {
  const file = e.target.files[0];
  if (file) {
    setImage(file);
    const base64 = await convertToBase64(file);
    setImagePreview(base64); // base64 저장!
  }
};

  const handleSubmit = (e) => {
    e.preventDefault();

    const newFunding = {
      fundingId: Date.now(),
      title: title.trim(),
      goalAmount: parseInt(goalAmount),
      currentAmount: 0,
      imagePreview,
      category,
      deadline,
      description,
      creator: user.nickname ,
      status: 'approved',
      participants: [],
    };

    // Zustand store에 추가
    addFunding(newFunding);

    // localStorage에도 저장
    const existing = JSON.parse(localStorage.getItem('fundings') || '[]');
    localStorage.setItem('fundings', JSON.stringify([...existing, newFunding]));

    console.log('📦 제출된 펀딩 데이터:', newFunding);
    alert('프로젝트가 성공적으로 등록되었습니다!');
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.formGroup}>
        <label className={styles.label}>프로젝트 제목</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="예: 따뜻한 커피를 위한 펀딩"
          className={styles.input}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>목표 금액 (원)</label>
        <input
          type="number"
          value={goalAmount}
          onChange={(e) => setGoalAmount(e.target.value)}
          placeholder="예: 500000"
          className={styles.input}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>카테고리</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={styles.select}
          required
        >
          <option value="">카테고리를 선택하세요</option>
          <option value="food">의류</option>
          <option value="pet">생필품</option>
          <option value="tech">테크/IT</option>
          <option value="art">예술/공연</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>마감일</label>
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className={styles.input}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>썸네일 이미지</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className={styles.fileInput}
        />
      </div>

      {imagePreview && (
        <div className={styles.imagePreview}>
          <img src={imagePreview} alt="미리보기" />
        </div>
      )}

      <div className={styles.formGroup}>
        <label className={styles.label}>프로젝트 소개</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={styles.textarea}
          placeholder="이 프로젝트를 시작하게 된 배경, 목표, 기대 효과 등을 자유롭게 작성해주세요."
          rows={6}
          required
        />
      </div>

      <button type="submit" className={styles.submitButton}>
        제출하기
      </button>
    </form>
  );
};

export default FundingForm;
