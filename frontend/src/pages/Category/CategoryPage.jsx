// src/pages/CategoryPage.jsx
import React, { useState } from 'react';
import FilterDropdown from '../../Component/Category/FilterDropdown';
import ProductCard from '../../Component/Category/ProductCard';
import pagestyles from './CategoryPage.module.css';
import filterstyles from '../../Component/Category/FilterDropdown.module.css';
 // filter-bar 스타일이 정의된 CSS 파일
import topImage from '../../assets/TOP.png'; // 이미지 파일명과 경로 확인

const CategoryPage = () => {
  const [filters, setFilters] = useState({
    height: '',
    weight: '',
    color: '',
    sort: 'popular',
  });

const colors = ['red', 'blue', 'yellow'];
const heights = ['150 이하', '155-160', '160-165', '165-170', '170-175', '175-180', '180 이상'];
const weights = ['40-50', '50-60', '60-70', '70-80', '80-90', '90-100', '100 이상'];

const products = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  name: `제품 ${i + 1}`,
  price: (i + 1) * 10000,
  color: colors[i % colors.length],
  height: heights[i % heights.length],
  weight: weights[i % weights.length],
}));

  const filteredProducts = products.filter(product => {
    if (filters.height && product.height !== filters.height) return false;
    if (filters.weight && product.weight !== filters.weight) return false;
    if (filters.color && product.color !== filters.color) return false;
    return true;
  });

  const sortedProducts = filteredProducts.slice().sort((a, b) => {
    switch (filters.sort) {
      case 'lowPrice':
        return a.price - b.price;
      case 'highPrice':
        return b.price - a.price;
      case 'popular':
      default:
        return 0; // 인기순은 그대로 출력
    }
  });

return (
  <div className={pagestyles.categoryPage}>
    <img className={pagestyles.topImage} src={topImage} alt="TOP" />
    <FilterDropdown filters={filters} setFilters={setFilters} />
    <div className={pagestyles.productGrid}>
      {sortedProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </div>
);
};


export default CategoryPage;
