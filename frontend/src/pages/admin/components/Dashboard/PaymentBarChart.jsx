import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import styles from './PaymentChart.module.css';

const PaymentBarChart = ({ data }) => (
  <div className={styles.chartBox}>
    <h3 className={styles.title}>일별 결제 건수</h3>
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default PaymentBarChart;
