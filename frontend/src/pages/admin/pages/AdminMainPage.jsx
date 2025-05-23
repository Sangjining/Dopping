import React, { useEffect } from 'react';
import StatsCard from '../components/Dashboard/StatsCard';
import PaymentBarChart from '../components/Dashboard/PaymentBarChart';
import PaymentPieChart from '../components/Dashboard/PaymentPieChart';

import { User, CreditCard, RefreshCcw, Layers } from 'lucide-react';

import useUserStore from '../../../store/userStore';
import usePaymentStore from '../../../store/paymentStore';
import useFundingStore from '../../../store/fundingStore';     // ✅ 수정
import useInquiryStore from '../../../store/inquiryStore';     // ✅ 수정


import styles from './AdminMainPage.module.css';
import { PAYMENT_STATUS } from '../../../constants/paymentStatus';

const AdminMainPage = () => {
  const { users, fetchUsers } = useUserStore();
const { payments, fetchPayments } = usePaymentStore();
const { fundings, fetchFundings } = useFundingStore();       // ✅ 수정
const { inquiries, fetchInquiries } = useInquiryStore();     // ✅ 수정


  useEffect(() => {
    fetchUsers();
    fetchPayments();
    fetchFundings();
    fetchInquiries();
  }, []);

  // 📊 PieChart용 상태 분포 계산
  const statusCounts = payments.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.entries(statusCounts).map(([key, value]) => ({
    label: PAYMENT_STATUS[key.toUpperCase()]?.label || key,
    value,
  }));

  // 📈 BarChart용 날짜별 건수 집계
  const barDataMap = payments.reduce((acc, p) => {
    const date = p.createdAt;
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});

  const barData = Object.entries(barDataMap).map(([date, count]) => ({
    date,
    count,
  }));

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>관리자 대시보드</h2>

      <div className={styles.cardGrid}>
        <StatsCard title="전체 유저" value={`${users.length}명`} icon={<User />} color="default" />
        <StatsCard
          title="결제 완료"
          value={`${payments.filter(p => p.status === PAYMENT_STATUS.PAID.code).length}건`}
          icon={<CreditCard />}
          color="green"
        />
        <StatsCard
          title="환불 요청"
          value={`${payments.filter(p => p.status === PAYMENT_STATUS.REFUND_REQUESTED.code).length}건`}
          icon={<RefreshCcw />}
          color="yellow"
        />
        <StatsCard title="전체 프로젝트" value={`${fundings.length}건`} icon={<Layers />} color="purple" />
      </div>

      <div className={styles.chartGrid}>
        <PaymentBarChart data={barData} />
        <PaymentPieChart data={pieData} />
      </div>
    </div>
  );
};

export default AdminMainPage;
