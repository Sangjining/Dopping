import { create } from 'zustand';
import axios from 'axios';
import { PAYMENT_STATUS } from '../constants/paymentStatus';

const usePaymentStore = create((set) => ({
  payments: [],

  // 결제 데이터 불러오기
  fetchPayments: async () => {
    try {
      const response = await axios.get('/data/payments.json');

      // ✅ 디버깅 로그: 응답 구조와 타입 확인
      console.log('📦 응답 데이터:', response.data);
      console.log('✅ 배열인가?', Array.isArray(response.data));

      // ❗여기서 배열 아니면 .map() 에러 뜸
      set({ payments: response.data });
    } catch (err) {
      console.error('❌ 결제 데이터 로딩 실패:', err);
    }
  },

  // 결제 상태 변경
  updatePaymentStatus: (id, newStatus) =>
    set((state) => ({
      payments: state.payments.map((p) =>
        p.paymentId === id ? { ...p, status: newStatus } : p
      ),
    })),

  // 결제 삭제
  deletePayment: (id) =>
    set((state) => ({
      payments: state.payments.filter((p) => p.paymentId !== id),
    })),
}));

export default usePaymentStore;
