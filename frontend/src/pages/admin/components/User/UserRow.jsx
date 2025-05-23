import React from 'react';
import useUserStore from '../../../../store/userStore';
import { USER_STATUS } from '../../../../constants/userStatus';
import styles from './UserTable.module.css';

const UserRow = ({ user, onShowDetail }) => {
  const toggleUserStatus = useUserStore((state) => state.toggleUserStatus);
  const deleteUser = useUserStore((state) => state.deleteUser);

  return (
    <tr className={styles.userRow}>
      <td onClick={() => onShowDetail(user)} style={{ cursor: 'pointer' }}>
        {user.nickname}
      </td>
      <td>{user.email}</td>
      <td>{user.joinedAt}</td>
      <td>
        {user.status === USER_STATUS.ACTIVE.code
          ? USER_STATUS.ACTIVE.label
          : USER_STATUS.SUSPENDED.label}
      </td>
      <td>
        <button
          className={styles.status}
          onClick={() => toggleUserStatus(user.id)}
        >
          {user.status === USER_STATUS.ACTIVE.code ? '정지' : '활성화'}
        </button>
        <button className={styles.danger} onClick={() => deleteUser(user.id)}>
          삭제
        </button>
      </td>
    </tr>
  );
};

export default UserRow;
