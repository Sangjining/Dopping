// src/Component/Category/ProductCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './productcard.module.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };

  // 대표 이미지: 두 번째가 있으면 그걸 쓰고, 없으면 첫 번째 이미지 사용
  const representativeImage = product.image?.[1] ?? product.image?.[0];

  return (
    <div className={styles.productCard} onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div className={styles.thumbnail}>
        <img src={representativeImage} alt={product.name} />
      </div>
      <div className={styles.productName}>{product.name}</div>
      <div className={styles.productPrice}>{product.price.toLocaleString()}원</div>
    </div>
  );
};

export default ProductCard;
