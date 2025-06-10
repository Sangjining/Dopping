import { create } from 'zustand';
import { PRODUCT_STATUS } from '../constants/product_Status';

export const useProductStore = create((set) => ({
  products: [],
  status: PRODUCT_STATUS.IDLE,

  fetchProducts: async () => {
    try {
      //set({ status: PRODUCT_STATUS.LOADING });

      // public/data/products.json에서 fetch
      const res = await fetch('/data/products.json');
      if (!res.ok) throw new Error('Failed to fetch product data');

      const data = await res.json();

      set({
        products: data,
        status: PRODUCT_STATUS.SUCCESS,
      });
    } catch (e) {
      console.error('Error fetching products:', e);
      set({ status: PRODUCT_STATUS.ERROR });
    }
  },

  getProductById: (id) => {
    const productId = parseInt(id);
    // fetchProducts 이후 상태에서 products 배열 참조
    return useProductStore.getState().products.find((p) => p.id === productId);
  },
}));
