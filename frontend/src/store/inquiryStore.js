import { create } from 'zustand';
import axios from 'axios';
import { INQUIRY_STATUS } from '../constants/inquiryStatus';

const useInquiryStore = create((set) => ({
  inquiries: [],

  fetchInquiries: async () => {
    try {
      const response = await axios.get('/data/inquiries.json');
      set({ inquiries: response.data });
    } catch (err) {
      console.error('문의 데이터 로딩 실패:', err);
    }
  },

  toggleInquiryStatus: (id) =>
    set((state) => ({
      inquiries: state.inquiries.map((inq) =>
        inq.id === id
          ? {
              ...inq,
              status:
                inq.status === INQUIRY_STATUS.PENDING.code
                  ? INQUIRY_STATUS.ANSWERED.code
                  : INQUIRY_STATUS.PENDING.code,
              answeredAt:
                inq.status === INQUIRY_STATUS.PENDING.code
                  ? new Date().toISOString().split('T')[0]
                  : null
            }
          : inq
      ),
    })),
    updateAnswerAndStatus: (id, answer) =>
  set((state) => ({
    inquiries: state.inquiries.map((inq) =>
      inq.id === id
        ? {
            ...inq,
            status: 'answered',
            answer: answer,
            answeredAt: new Date().toISOString().split('T')[0],
          }
        : inq
    ),
  })),
    

  deleteInquiry: (id) =>
    set((state) => ({
      inquiries: state.inquiries.filter((inq) => inq.id !== id),
    })),
}));

export default useInquiryStore;
