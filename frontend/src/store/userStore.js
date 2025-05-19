import { create } from 'zustand';
import { dummyUsers } from '../data/users';

const userStore = create((set) => ({
  users: dummyUsers,

  toggleUserStatus: (id) =>
    set((state) => ({
      users: state.users.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === 'active' ? 'suspended' : 'active',
            }
          : user
      ),
    })),

  deleteUser: (id) =>
    set((state) => ({
      users: state.users.filter((user) => user.id !== id),
    })),
}));

export default userStore;