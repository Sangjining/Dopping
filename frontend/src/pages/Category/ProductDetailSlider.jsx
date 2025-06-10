import React, { useState } from 'react';
import styled from 'styled-components';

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
    <SliderWrapper>
      <ArrowButton onClick={prevSlide}>&lt;</ArrowButton>
      <Image src={images[current]} alt={`Slide ${current + 1}`} />
      <ArrowButton onClick={nextSlide}>&gt;</ArrowButton>
    </SliderWrapper>
  );
};

export default ProductDetailSlider;

const SliderWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Image = styled.img`
  width: 500px;
  height: 900px;
  border-radius: 12px;
  object-fit: cover;
  margin:4rem auto;
`;

const ArrowButton = styled.button`
  background: transparent;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  margin: 0 1rem;
`;
