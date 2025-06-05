// src/pages/CategoryPage.jsx
import React, { useState } from 'react';
import FilterDropdown from '../../Component/Category/FilterDropdown';
import ProductCard from '../../Component/Category/ProductCard';
import styles from './CategoryPage.module.css';

const CategoryPage = () => {
  const [filters, setFilters] = useState({
    height: '',
    weight: '',
    color: '',
    sort: 'popular',
  });

  const products = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `제품 ${i + 1}`,
    price: (i + 1) * 10000, // 숫자형 유지
    color: i % 2 === 0 ? 'red' : 'blue',
    height: i % 3 === 0 ? '150 이하' : '155-160',
    weight: i % 2 === 0 ? '50-60' : '40-50',
  }));

  return (
    <div className={styles.categoryPage}>
      <h2>상의</h2>
      <FilterDropdown filters={filters} setFilters={setFilters} />
      <div className={styles.productGrid}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
