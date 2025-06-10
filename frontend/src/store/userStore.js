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

  // 현재 로그인 유저 반환
  getCurrentUser: () => {
    return get().currentUser || null;
  },

  // 로그아웃
  signOut: () => {
    set({ currentUser: null });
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

  // 유저 정보 수정 (🆕 마이페이지에서 사용)
  updateUserInfo: (userId, newData) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.userId === userId ? { ...user, ...newData } : user
      ),
    })),

  // 결제 불러오기
  payments: [],
  fetchPayments: async () => {
    try {
      const res = await axios.get('/data/payments.json');
      set({ payments: res.data });
    } catch (err) {
      console.error('결제 데이터 불러오기 실패:', err);
    }
  },

  // 문의 불러오기
  inquiries: [],
  fetchInquiries: async () => {
    try {
      const res = await axios.get('/data/inquiries.json');
      set({ inquiries: res.data });
    } catch (err) {
      console.error('문의 데이터 불러오기 실패:', err);
    }
  },
}));

export default useUserStore;


