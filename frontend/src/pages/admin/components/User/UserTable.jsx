// ✅ UserTable.jsx
import React from 'react';
import UserRow from './UserRow';
import styles from './UserTable.module.css';

const UserTable = ({ users, onShowDetail }) => {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>닉네임</th>
          <th>이메일</th>
          <th>가입일</th>
          <th>상태</th>
          <th>관리</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <UserRow key={user.id} user={user} onShowDetail={onShowDetail} /> // ✅ 꼭 전달
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
