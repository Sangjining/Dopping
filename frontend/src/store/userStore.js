import { create } from 'zustand';
import axios from 'axios';
import { USER_STATUS } from '../constants/userStatus';

const useUserStore = create((set) => ({
  users: [],

  // 유저 데이터 불러오기
  fetchUsers: async () => {
    try {
      const response = await axios.get('/data/users.json');
      set({ users: response.data });
    } catch (error) {
      console.error('유저 데이터 로딩 실패:', error);
    }
  },

  // 유저 상태 토글
  toggleUserStatus: (id) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === USER_STATUS.ACTIVE.code
                  ? USER_STATUS.SUSPENDED.code
                  : USER_STATUS.ACTIVE.code,
            }
          : user
      ),
    })),

  // 유저 삭제
  deleteUser: (id) =>
    set((state) => ({
      users: state.users.filter((user) => user.id !== id),
    })),
}));

export default useUserStore;
