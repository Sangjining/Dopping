import { create } from 'zustand';
import axios from 'axios';
import { USER_STATUS } from '../constants/userStatus';

const useUserStore = create((set, get) => ({
  users: [],
  currentUser: null,

  // 유저 데이터 로딩
  fetchUsers: async () => {
    try {
      const response = await axios.get('/data/users.json');
      set({ users: response.data });
    } catch (error) {
      console.error('유저 데이터 로딩 실패:', error);
    }
  },

  // 회원가입 (상태에만 반영, 저장 안 함)
  signUp: (newUser) => {
    const { users } = get();
    const exists = users.some((user) => user.id === newUser.id);
    if (exists) {
      return { success: false, message: '이미 존재하는 아이디입니다.' };
    }

    const updatedUsers = [
      ...users,
      {
        ...newUser,
        role: 'user',
        status: USER_STATUS.ACTIVE.code,
      },
    ];
    set({ users: updatedUsers });
    return { success: true };
  },

  // 로그인 (상태에서만 검증)
  signIn: ({ id, password }) => {
    const { users } = get();
    const user = users.find((u) => u.id === id && u.password === password);
    if (user) {
      set({ currentUser: user });
      return { success: true, user };
    }
    return { success: false, message: '아이디 또는 비밀번호가 올바르지 않습니다.' };
  },

  // 현재 로그인 유저
  getCurrentUser: () => {
    return get().currentUser || null;
  },

  // 로그아웃
  signOut: () => {
    set({ currentUser: null });
  },
}));

export default useUserStore;
