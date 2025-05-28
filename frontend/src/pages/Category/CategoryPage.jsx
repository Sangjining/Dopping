import React, { useState } from 'react';
import FilterDropdown from '../../Component/Category/FilterDropdown';
import ProductCard from '../../Component/Category/ProductCard';
import './CategoryPage.module.css';


const CategoryPage = () => {

  const Products = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `제품 ${i + 1}`,
    price: (i + 1) * 10000,
    color: i % 2 === 0 ? 'red' : 'blue',
    height: i % 3 === 0 ? '150 이하' : '155-160',
    weight: i % 2 === 0 ? '50-60' : '40-50',
  }));

  const [filters, setFilters] = useState({
    height: '',
    weight: '',
    color: '',
    sort: 'popular',
  });

  // 더미 상품 데이터
  const products = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `제품 ${i + 1}`,
    price: `${(i + 1) * 10000}원`,
  }));

  return (
    <div className="category-page">
      <h2>상의</h2>
      <FilterDropdown filters={filters} setFilters={setFilters} />

      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;