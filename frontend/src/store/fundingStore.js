import { create } from 'zustand';
import axios from 'axios';

const useFundingStore = create((set) => ({
  fundings: [],

  fetchFundings: async () => {
    try {
      const response = await axios.get('/data/fundingData.json');
      set({ fundings: response.data });
    } catch (error) {
      console.error('펀딩 데이터 로딩 실패:', error);
    }
  },

  updateFundingStatus: (id, newStatus) => {
    set((state) => ({
      fundings: state.fundings.map((f) =>
        f.fundingId === id ? { ...f, status: newStatus } : f
      ),
    }));
  },
}));

export default useFundingStore;
