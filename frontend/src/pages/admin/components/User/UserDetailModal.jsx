import React from 'react';
import styles from './UserDetailModal.module.css';

const UserDetailModal = ({ user, onClose }) => {
  if (!user) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.subtitle}>유저 상세 정보</h2>
        <ul className={styles.userInfo}>
          <li><strong>닉네임:</strong> {user.nickname}</li>
          <li><strong>이메일:</strong> {user.email}</li>
          <li><strong>전화번호:</strong> {user.phone}</li>
          <li><strong>생년월일:</strong> {user.birth}</li>
          <li><strong>가입일:</strong> {user.joinedAt}</li>
          <li><strong>상태:</strong> {user.status === 'active' ? '✅ 활성' : '⛔ 정지'}</li>
        </ul>
        <button className={styles.closeButton} onClick={onClose}>닫기</button>
      </div>
    </div>
  );
};

export default UserDetailModal;
