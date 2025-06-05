import React from 'react';
import styles from './productcard.module.css';

const ProductCard = ({ product }) => {
  return (
    <div className={styles.productCard}>
      <div className={styles.thumbnail}>
        {/* 이미지가 없으면 배경색만 나오지만, 이미지 URL 있으면 이렇게 넣을 수 있음 */}
        {/* <img src={product.imageUrl} alt={product.name} /> */}
      </div>
      <div className={styles.productName}>{product.name}</div>
      <div className={styles.productPrice}>{product.price.toLocaleString()}원</div>
    </div>
  );
};

export default ProductCard;

