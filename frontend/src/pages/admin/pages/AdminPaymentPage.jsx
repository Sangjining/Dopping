import React, { useEffect, useState } from 'react';
import usePaymentStore from '../../../store/paymentStore';
import PaymentTable from '../components/Payment/PaymentTable';
import PaymentDetailModal from '../components/Payment/PaymentDetailModal';

const AdminPaymentPage = () => {
  const { payments, fetchPayments } = usePaymentStore();
  const [selectedPayment, setSelectedPayment] = useState(null);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  return (
    <>
      <h2>결제 관리</h2>
      <PaymentTable payments={payments} onShowDetail={setSelectedPayment} />
      {selectedPayment && (
        <PaymentDetailModal
          payment={selectedPayment}
          onClose={() => setSelectedPayment(null)}
        />
      )}
    </>
  );
};

export default AdminPaymentPage;
