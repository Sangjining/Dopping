import { create } from 'zustand';
import { MAINIMAGE_STATUS } from '../constants/mainImageStatus';

export const useMainImageStore = create((set) => ({
  mainImages: [],
  status: MAINIMAGE_STATUS.IDLE,

  fetchMainImages: async () => {
    try {
      set({ status: MAINIMAGE_STATUS.LOADING });

      const response = await fetch('/data/mainImages.json'); // ✅ public 폴더 기준
      const data = await response.json();

      set({ mainImages: data, status: MAINIMAGE_STATUS.SUCCESS });
    } catch (error) {
      console.error('🔥 메인 이미지 불러오기 실패:', error);
      set({ status: MAINIMAGE_STATUS.ERROR });
    }
  },
}));
