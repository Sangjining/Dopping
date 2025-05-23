import React from 'react';
import { PAYMENT_STATUS } from '../../../../constants/paymentStatus';
import styles from './PaymentDetailModal.module.css';

const PaymentDetailModal = ({ payment, onClose }) => {
  if (!payment) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>결제 상세 정보</h2>
        <ul className={styles.info}>
          <li><strong>닉네임:</strong> {payment.nickname}</li>
          <li><strong>결제금액:</strong> {payment.amount.toLocaleString()}원</li>
          <li><strong>은행명:</strong> {payment.bank}</li>
          <li><strong>계좌번호:</strong> {payment.accountNumber}</li>
          <li><strong>결제수단:</strong> {payment.method}</li>
          <li><strong>상태:</strong> {PAYMENT_STATUS[payment.status.toUpperCase()]?.label}</li>
          <li><strong>결제일:</strong> {payment.createdAt}</li>
        </ul>
        <button className={styles.closeButton} onClick={onClose}>닫기</button>
      </div>
    </div>
  );
};

export default PaymentDetailModal;
