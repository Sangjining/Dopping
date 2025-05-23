import React, { useState } from 'react';
import useInquiryStore from '../../../../store/inquiryStore';
import { INQUIRY_STATUS } from '../../../../constants/inquiryStatus';
import styles from './InquiryDetailModal.module.css';

const InquiryDetailModal = ({ inquiry, onClose }) => {
  const [reply, setReply] = useState(inquiry.answer || '');
  const { updateAnswerAndStatus } = useInquiryStore();
  if (!inquiry) return null;

  const handleSubmit = () => {
  updateAnswerAndStatus(inquiry.id, reply);
  alert('답변이 저장되었습니다.');
  onClose();
};

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>문의 상세</h2>
        <p><strong>제목:</strong> {inquiry.title}</p>
        <p><strong>내용:</strong> {inquiry.content}</p>
        <p><strong>작성일:</strong> {inquiry.createdAt}</p>

        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="답변을 입력하세요..."
          rows={5}
          className={styles.textarea}
        />

        <div className={styles.actions}>
          <button onClick={handleSubmit}>답변 완료 처리</button>
          <button onClick={onClose}>닫기</button>
        </div>
      </div>
    </div>
  );
};

export default InquiryDetailModal;