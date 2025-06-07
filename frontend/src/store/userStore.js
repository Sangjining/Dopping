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

  // 회원가입
  signUp: (formData) => {
    const { users } = get();
    const exists = users.some((user) => user.userId === formData.userId);
    if (exists) {
      return { success: false, message: '이미 존재하는 아이디입니다.' };
    }

    const newUser = {
      id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
      userId: formData.userId,
      password: formData.password,
      nickname: formData.nickname,
      email: formData.email,
      phone: formData.phone,
      birth: formData.birth,
      joinedAt: new Date().toISOString().split('T')[0], // YYYY-MM-DD
      role: 'user',
      status: USER_STATUS.ACTIVE.code,
    };

    const updatedUsers = [...users, newUser];
    set({ users: updatedUsers });
    return { success: true };
  },

  // 로그인
  signIn: ({ userId, password }) => {
    const { users } = get();
    const user = users.find((u) => u.userId === userId && u.password === password);
    if (user) {
      set({ currentUser: user });
      return { success: true, user };
    }
    return { success: false, message: '아이디 또는 비밀번호가 올바르지 않습니다.' };
  },

  getCurrentUser: () => {
    return get().currentUser || null;
  },

  signOut: () => {
    set({ currentUser: null });
  },
}));

export default useUserStore;

