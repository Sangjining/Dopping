import React from 'react';
import PaymentRow from './PaymentRow';
import styles from './PaymentTable.module.css';

const PaymentTable = ({ payments, onShowDetail }) => {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>닉네임</th>
          <th>결제금액</th>
          <th>은행명</th>
          <th>계좌번호</th>
          <th>결제수단</th>
          <th>상태</th>
          <th>결제일</th>
          <th>관리</th>
        </tr>
      </thead>
      <tbody>
        {(payments || []).map((payment) => (
          <PaymentRow
            key={payment.paymentId}
            payment={payment}
            onShowDetail={onShowDetail}
          />
        ))}
      </tbody>
    </table>
  );
};

export default PaymentTable;
