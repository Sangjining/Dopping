import React from 'react';
import useUserStore from '../../../../store/userStore';

const UserRow = ({ user, onShowDetail }) => {
  const toggleUserStatus = useUserStore((state) => state.toggleUserStatus);
  const deleteUser = useUserStore((state) => state.deleteUser);

  return (
    <tr>
      <td
        onClick={() => onShowDetail(user)}
        style={{ cursor: 'pointer' }}
      >
        {user.nickname}
      </td>
      <td>{user.email}</td>
      <td>{user.joinedAt}</td>
      <td>{user.status === 'active' ? '✅ 활성' : '⛔ 정지'}</td>
      <td>
        <button onClick={() => toggleUserStatus(user.id)}>
          {user.status === 'active' ? '정지' : '활성화'}
        </button>
        <button
          onClick={() => deleteUser(user.id)}
          style={{ marginLeft: '8px', color: 'red' }}
        >
          삭제
        </button>
      </td>
    </tr>
  );
};

export default UserRow;