// store/fundingStore.js
import { create } from 'zustand';
import axios from 'axios';
import { FUNDING_STATUS } from '../constants/fundingStatus';

const useFundingStore = create((set) => ({
  fundings: [],

  fetchFundings: async () => {
    try {
      const response = await axios.get('/data/fundingData.json');
      const savedLocalFundings = JSON.parse(localStorage.getItem('fundings') || '[]');

      // ✅ JSON 데이터 + localStorage 데이터 병합
      set({ fundings: [...response.data, ...savedLocalFundings] });
    } catch (error) {
      console.error('펀딩 데이터 로딩 실패:', error);
    }
  },

  addFunding: (newFunding) =>
    set((state) => ({
      fundings: [...state.fundings, newFunding],
    })),

  approveFunding: (id) =>
    set((state) => ({
      fundings: state.fundings.map((f) =>
        f.fundingId === id ? { ...f, status: FUNDING_STATUS.APPROVED.code } : f
      ),
    })),

  rejectFunding: (id) =>
    set((state) => ({
      fundings: state.fundings.map((f) =>
        f.fundingId === id ? { ...f, status: FUNDING_STATUS.REJECTED.code } : f
      ),
    })),

  closeFunding: (id) =>
    set((state) => ({
      fundings: state.fundings.map((f) =>
        f.fundingId === id ? { ...f, status: FUNDING_STATUS.CLOSED.code } : f
      ),
    })),
}));

export default useFundingStore;
