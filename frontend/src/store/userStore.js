import { create } from 'zustand';
import { USER_STATUS } from '../constants/userStatus';

const useUserStore = create((set, get) => ({
  users: JSON.parse(localStorage.getItem('users')) || [],

  fetchUsers: () => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    set({ users });
  },

  // 회원가입
  signUp: (newUser) => {
    const { users } = get();
    const exists = users.some((user) => user.id === newUser.id);
    if (exists) {
      return { success: false, message: '이미 존재하는 아이디입니다.' };
    }
    const updatedUsers = [...users, { ...newUser, status: USER_STATUS.ACTIVE.code }];
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    set({ users: updatedUsers });
    return { success: true };
  },

  // 로그인
  signIn: ({ id, password }) => {
    const { users } = get();
    const user = users.find((u) => u.id === id && u.password === password);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      return { success: true, user };
    }
    return { success: false, message: '아이디 또는 비밀번호가 올바르지 않습니다.' };
  },

  // 현재 로그인된 유저 가져오기
  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('currentUser'));
  },

  // 로그아웃
  signOut: () => {
    localStorage.removeItem('currentUser');
  },
}));


export default useUserStore;
