import React from 'react';
import styles from './StatsCard.module.css';

const StatsCard = ({ title, value, icon, color = 'default' }) => {
  return (
    <div className={`${styles.card} ${styles[color]}`}>
      <div className={styles.icon}>{icon}</div>
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        <h3 className={styles.value}>{value}</h3>
      </div>
    </div>
  );
};

export default StatsCard;
