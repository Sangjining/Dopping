import React from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from 'recharts';
import styles from './PaymentChart.module.css';

const COLORS = ['#16a34a', '#eab308', '#dc2626', '#6b7280'];

const PaymentPieChart = ({ data }) => (
  <div className={styles.chartBox}>
    <h3 className={styles.title}>결제 상태 분포</h3>
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="label"
          outerRadius={80}
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export default PaymentPieChart;
