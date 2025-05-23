// src/pages/main/ProductDetailPage.jsx
import React from 'react';
import './ProductDetailPage.css'; 

function ProductDetailPage() {
  return (
    <div className="product-detail-container">
      <div className="product-main-info">
        <div className="product-image-carousel">
          <button className="carousel-btn">{'<'}</button>
          <div className="image-box">제품사진</div>
          <button className="carousel-btn">{'>'}</button>
        </div>

        <div className="product-info-text">
          <h2>제품 이름</h2>
          <p className="price">가격</p>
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
        {/* 상세 콘텐츠 영역 */}
      </div>
    </div>
  );
}

export default ProductDetailPage;