import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const BannerSlider = () => {
  const banners = [
    'https://covernat.co.kr/editorial/2025/main/p_25hotsummer_main_250507.jpg',
    'https://covernat.co.kr/editorial/2025/main/p_25summerch_main05_250509.jpg',
    'https://covernat.co.kr/editorial/2025/main/p_hotsummerwoman_main_250512.jpg',
  ];

  const [current, setCurrent] = useState(0);

  // 자동 슬라이드 (3초마다 전환)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % banners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const nextSlide = () => setCurrent((current + 1) % banners.length);
  const prevSlide = () => setCurrent((current - 1 + banners.length) % banners.length);

  return (
    <SliderWrapper>
      <Arrow onClick={prevSlide}><FaChevronLeft /></Arrow>
      <Image src={banners[current]} alt={`배너 ${current + 1}`} />
      <Arrow onClick={nextSlide} right><FaChevronRight /></Arrow>
    </SliderWrapper>
  );
};

export default BannerSlider;

// styled-components

const SliderWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 800px;
  overflow: hidden;
  margin-top: 60px;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: all 0.5s ease-in-out;
`;

const Arrow = styled.div`
  position: absolute;
  top: 50%;
  ${props => (props.right ? 'right: 20px' : 'left: 20px')};
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.3);
  padding: 0.5rem;
  border-radius: 50%;
  color: white;
  cursor: pointer;
  z-index: 1;

  &:hover {
    background: rgba(0, 0, 0, 0.6);
  }
`;
