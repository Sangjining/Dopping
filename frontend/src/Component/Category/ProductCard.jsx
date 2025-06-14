// src/Component/Category/ProductCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './productcard.module.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className={styles.productCard} onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div className={styles.thumbnail}>
        <img src={product.imageUrl} alt={product.name} />
      </div>
      <div className={styles.productName}>{product.name}</div>
      <div className={styles.productPrice}>{product.price.toLocaleString()}원</div>
    </div>
  );
};

export default ProductCard;

