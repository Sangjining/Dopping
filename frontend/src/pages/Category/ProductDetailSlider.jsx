import React, { useState } from 'react';
import styles from './ProductDetailSlider.module.css';

const ProductDetailSlider = ({ images }) => {
  const [current, setCurrent] = useState(0);

  if (!images || images.length === 0) {
    return <p>이미지가 없습니다.</p>;
  }

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
  <div className={styles.sliderWrapper}>
  <button className={`${styles.arrowButton} ${styles.left}`} onClick={prevSlide}>&lt;</button>
  <img className={styles.sliderImage} src={images[current]} alt={`Slide ${current + 1}`} />
  <button className={`${styles.arrowButton} ${styles.right}`} onClick={nextSlide}>&gt;</button>
</div>
)};


export default ProductDetailSlider;