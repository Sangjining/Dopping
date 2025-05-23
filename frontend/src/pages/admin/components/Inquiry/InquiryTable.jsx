import React from 'react';
import InquiryRow from './InquiryRow';
import styles from './InquiryTable.module.css';

const InquiryTable = ({ inquiries, onShowDetail }) => {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>닉네임</th>
          <th>이메일</th>
          <th>제목</th>
          <th>상태</th>
          <th>작성일</th>
          <th>관리</th>
        </tr>
      </thead>
      <tbody>
        {inquiries.map((inquiry) => (
          <InquiryRow key={inquiry.id} inquiry={inquiry} onShowDetail={onShowDetail} />
        ))}
      </tbody>
    </table>
  );
};

export default InquiryTable;