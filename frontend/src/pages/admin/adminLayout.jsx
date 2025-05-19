import React from 'react';
import { Outlet } from 'react-router-dom';
import SidebarLayout from './components/Sidebar/SidebarLayout';
import styles from './Layout.module.css';

const AdminLayout = () => {
  return (
    <div className={styles.adminContainer}>
      <SidebarLayout />
      <main className={styles.content}>
        <Outlet /> {/* ✅ 여기에 자식 컴포넌트가 렌더링됨 */}
      </main>
    </div>
    
  );
};

export default AdminLayout;
