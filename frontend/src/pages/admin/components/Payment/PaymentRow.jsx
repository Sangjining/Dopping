import React from 'react';
import usePaymentStore from '../../../../store/paymentStore';
import { PAYMENT_STATUS } from '../../../../constants/paymentStatus';
import styles from './PaymentTable.module.css';

const PaymentRow = ({ payment, onShowDetail }) => {
  const { updatePaymentStatus, deletePayment } = usePaymentStore();

  const handleRefundComplete = () => {
    updatePaymentStatus(payment.paymentId, PAYMENT_STATUS.REFUNDED.code); // ✅ 여기 변경
  };

  return (
    <tr className={styles.row}>
      <td onClick={() => onShowDetail(payment)} style={{ cursor: 'pointer', textDecoration: 'underline' }}>
        {payment.nickname}
      </td>
      <td>{payment.amount.toLocaleString()}원</td>
      <td>{payment.bank}</td>
      <td>{payment.accountNumber}</td>
      <td>{payment.method}</td>
      <td>{PAYMENT_STATUS[payment.status.toUpperCase()]?.label}</td>
      <td>{payment.createdAt}</td>
      <td>
        <div className={styles.buttonGroup}>
          {payment.status === PAYMENT_STATUS.REFUND_REQUESTED.code && (
            <button onClick={handleRefundComplete}>환불 완료 처리</button>
          )}
          <button onClick={() => deletePayment(payment.paymentId)}>삭제</button>
        </div>
      </td>
    </tr>
  );
};

export default PaymentRow;
