import React from 'react';
import styles from './productcard.module.css';

const ProductCard = ({ product }) => {
  return (
    <div className={styles.productCard}>
      <div className={styles.thumbnail} />
      <div className={styles.productName}>{product.name}</div>
      <div className={styles.productPrice}>{product.price}</div>
    </div>
  );
};

export default ProductCard;
