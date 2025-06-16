import React, { useEffect, useState } from 'react';
import FilterDropdown from '../../Component/Category/FilterDropdown';
import ProductCard from '../../Component/Category/ProductCard';
import pagestyles from './CategoryPage.module.css';
import { useProductStore } from '../../store/productStore';
import topImage from '../../assets/TOP.png';

const CategoryPage = () => {
  const [filters, setFilters] = useState({
    height: '',
    weight: '',
    color: '',
    sort: 'popular',
  });

  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const products = useProductStore((state) => state.products);

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts();
    }
  }, [products.length, fetchProducts]);

  const filteredProducts = products.filter((product) => {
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
      default:
        return 0;
    }
  });

  // ✅ 총 카드 수를 32개로 맞추기 위한 filler 카드 계산
  const TOTAL_CARD_COUNT = 32;
  const fillerCount = Math.max(0, TOTAL_CARD_COUNT - sortedProducts.length);

  const fillerCards = Array.from({ length: fillerCount }, (_, i) => (
    <div key={`filler-${i}`} className={pagestyles.fillerCard}>
      <button className={pagestyles.fillerButton} disabled>
        🔜 추가 상품 준비 중
      </button>
    </div>
  ));

  return (
    <div className={pagestyles.categoryPage}>
      <img className={pagestyles.topImage} src={topImage} alt="TOP" />
      <FilterDropdown filters={filters} setFilters={setFilters} />
      <div className={pagestyles.productGrid}>
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {fillerCards}
      </div>
    </div>
  );
};

export default CategoryPage;
