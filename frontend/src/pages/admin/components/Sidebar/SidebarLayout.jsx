import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './SidebarLayout.module.css';

const SidebarLayout = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>관리자 페이지</div>
      <nav className={styles.nav}>
        <NavLink to="/admin" end className={({ isActive }) => isActive ? styles.active : ''}>
          대시보드
        </NavLink>
        <NavLink to="/admin/users" className={({ isActive }) => isActive ? styles.active : ''}>
          유저 관리
        </NavLink>
        <NavLink to="/admin/projects" className={({ isActive }) => isActive ? styles.active : ''}>
          프로젝트
        </NavLink>
        <NavLink to="/admin/payments" className={({ isActive }) => isActive ? styles.active : ''}>
          결제 관리
        </NavLink>
        <NavLink to="/admin/qna" className={({ isActive }) => isActive ? styles.active : ''}>
          문의 관리
        </NavLink>
      </nav>
      <div className={styles.bottomLink}>
        <NavLink to="/" className={({ isActive }) => isActive ? styles.active : ''}>
          🏠 홈으로 돌아가기
        </NavLink>
      </div>
    </aside>
  );
};

export default SidebarLayout;
