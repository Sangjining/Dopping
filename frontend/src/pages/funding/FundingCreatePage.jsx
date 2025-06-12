import React from 'react';
import FundingForm from './FundingForm';
import styles from './FundingCreate.module.css';

const FundingCreatePage = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>펀딩 프로젝트 등록하기</h2>
      <FundingForm />
    </div>
  );
};

export default FundingCreatePage;
