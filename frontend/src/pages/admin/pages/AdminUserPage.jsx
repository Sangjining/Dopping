import React, { useState, useEffect } from 'react';
import useUserStore from '../../../store/userStore';
import UserTable from '../components/User/UserTable';
import UserDetailModal from '../components/User/UserDetailModal';

const AdminUserPage = () => {
  const { users, fetchUsers } = useUserStore();
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCloseModal = () => {
    setSelectedUser(null);
  };

  return (
    <>
      <h2>유저 관리</h2>
      <UserTable users={users} onShowDetail={setSelectedUser} />
      <UserDetailModal user={selectedUser} onClose={handleCloseModal} />
    </>
  );
};

export default AdminUserPage;
