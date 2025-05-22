import React from 'react';
import FundingRow from './FundingRow';
import styles from './FundingTable.module.css';

const FundingTable = ({ fundings, onShowDetail }) => {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>제목</th>
          <th>작성자</th>
          <th>목표 금액</th>
          <th>현재 금액</th>
          <th>상태</th>
          <th>관리</th>
        </tr>
      </thead>
      <tbody>
        {fundings.map((f) => (
          <FundingRow key={f.fundingId} funding={f} onShowDetail={onShowDetail} />
        ))}
      </tbody>
    </table>
  );
};

export default FundingTable;
