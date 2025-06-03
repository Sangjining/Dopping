import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import './ProductDetailPage.css';

const products = [
  {
    id: 1,
    images: [
      'https://www.spao.com/web/product/small/202504/eb781f20301ae6ab7961f58a9afc79d0.jpg',
      'https://www.spao.com/web/product/extra/small/202504/b82939487cfa6b15f1ef7ae62c1257ee.jpg',
      'https://www.spao.com/web/product/extra/small/202504/36246c1d59f6632d62927b972f3e5164.jpg',
    ],
    name: '세미 크롭 슬림 반팔티',
    price: 17910,
  },
  {
    id: 2,
    images: [
      'https://www.spao.com/web/product/small/202504/0bd895864dcbf38c02425864e9291c57.jpg',
      'https://www.spao.com/web/product/extra/small/202501/4d30cd37cb98f4c8035b4e2ce67f0561.jpg',
      'https://www.spao.com/web/product/extra/small/202501/1dc3ad70878038d8919968bf8a0e485e.jpg',
    ],
    name: '썸머 카디건',
    price: 20930,
  },
  {
    id: 3,
    images: [
      'https://www.spao.com/web/product/small/202504/ca0c87c57a82f3844056e78dd1cd6bcd.jpg',
      'https://cafe24img.poxo.com/spao/web/product/extra/small/202504/8d61d28b5458a0f718fea55f18483dfa.jpg',
      'https://cafe24img.poxo.com/spao/web/product/extra/small/202504/4eb301aa183dc7424add179fe886b5e7.jpg',
    ],
    name: '루즈핏 반팔 티',
    price: 19900,
  },
];

function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!product) {
    return <div className="product-detail-container">상품을 찾을 수 없습니다.</div>;
  }

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="product-detail-container">
      <div className="product-main-info">
        <div className="product-image-carousel">
          <button className="carousel-btn" onClick={handlePrev}>{'<'}</button>
          <div className="image-box">
            <img src={product.images[currentIndex]} alt="제품 이미지" />
          </div>
          <button className="carousel-btn" onClick={handleNext}>{'>'}</button>
        </div>

        <div className="product-info-text">
          <h2>{product.name}</h2>
          <p className="price">{product.price.toLocaleString()}원</p>
          <p className="reviews">리뷰 00개</p>

          <div className="actions">
            <button className="like">🤍 좋아요</button>
            <button className="cart">장바구니</button>
            <button className="buy">구매하기</button>
          </div>
        </div>
      </div>

      <div className="product-detail-description">
        <h3>제품 상세페이지</h3>
        <p>여기에 더 자세한 설명이나 이미지 등을 넣을 수 있습니다.</p>
      </div>
    </div>
  );
}

export default ProductDetailPage;
