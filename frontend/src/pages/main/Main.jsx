 import React from 'react';
import styled from 'styled-components';
import BannerSlider from '../main/BannerSlider'; 

const Main = () => {
  return (
    <MainWrapper>
      <BannerSlider />

      <SearchSection>
        <SearchInput type="text" placeholder="상품을 검색해보세요" />
        <SearchButton>검색</SearchButton>
      </SearchSection>

      <SectionTitle>🔥 상품 베스트</SectionTitle>
      <ProductGrid>
        {products.map((product, index) => (
          <ProductCard key={index}>
            <ProductImage src={product.image} alt={product.name} />
            <ProductName>{product.name}</ProductName>
            <ProductPrice>{product.price.toLocaleString()}원</ProductPrice>
          </ProductCard>
        ))}
      </ProductGrid>


  <SectionTitle>✨ Dopping Pick</SectionTitle>
  <ProductGrid>
    <ProductCard>
      <ProductImage src="https://example.com/pick1.jpg" />
      <ProductName>도핑픽 1</ProductName>
      <ProductPrice>₩29,000</ProductPrice>
    </ProductCard>
    <ProductCard>
      <ProductImage src="https://example.com/pick2.jpg" />
      <ProductName>도핑픽 2</ProductName>
      <ProductPrice>₩31,000</ProductPrice>
    </ProductCard>
    <ProductCard>
      <ProductImage src="https://example.com/pick3.jpg" />
      <ProductName>도핑픽 3</ProductName>
      <ProductPrice>₩26,000</ProductPrice>
    </ProductCard>
  </ProductGrid>
  
      <DummyContent /> {/* ✅ 스크롤 테스트용 더미 콘텐츠 */}
      
      <InfoSection>
  ⓒ 2025 Dopping. All rights reserved.
</InfoSection>
    </MainWrapper>
  );
};

export default Main;

// styled-components

const products = [
  {
    image: 'https://spao.com/web/product/big/202403/7ad7ffbfb05c3e95c9e9d8b1e2c1788c.jpg',
    name: '베이직 반팔 티',
    price: 12900,
  },
  {
    image: 'https://spao.com/web/product/big/202403/113601ac5ad6f1968f1e014f37e479cc.jpg',
    name: '오버핏 맨투맨',
    price: 19900,
  },
  {
    image: 'https://spao.com/web/product/big/202404/b927cb918cb62cf4ec678ed98159a548.jpg',
    name: '루즈핏 반팔 티',
    price: 29900,
  },
  {
    image: 'https://spao.com/web/product/big/202404/419bde53d4a5144b1f0eec93315e47ef.jpg',
    name: '후드 집업',
    price: 34900,
  },
  {
    image: 'https://spao.com/web/product/big/202404/419bde53d4a5144b1f0eec93315e47ef.jpg',
    name: '화이트 반팔 티',
    price: 34900,
  },
  {
    image: 'https://spao.com/web/product/big/202404/419bde53d4a5144b1f0eec93315e47ef.jpg',
    name: '린넨 오버핏 반팔 티',
    price: 34900,
  }
];


const MainWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const Banner = styled.div`
  width: 100%;
  height: 800px;
  background-image: url('https://covernat.co.kr/editorial/2025/main/p_25hotsummer_main_250507.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  margin-top: 60px; /* NavBar가 fixed니까 밀어줌 */
`;

const SearchSection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 5rem auto;
  gap: 1rem;
`;

const SearchInput = styled.input`
  padding: 0.8rem 1rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 300px;
`;

const SearchButton = styled.button`
  padding: 0.8rem 1.2rem;
  font-size: 1rem;
  background-color: black;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background-color: #333;
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 2rem;
  font-weight: bold;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
  padding: 0 2rem 4rem;
  width: 100%;
  max-width: 1950px;
`;

const ProductCard = styled.div`
  background-color: #f9f9f9;
  border-radius: 12px;
  padding: 8rem;
  text-align: center;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.08);
`;

const ProductImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 8px;
`;

const ProductName = styled.p`
  margin-top: 1rem;
  font-size: 1rem;
  font-weight: 600;
`;

const ProductPrice = styled.p`
  margin-top: 0.5rem;
  font-size: 1rem;
  color: #444;
`;

const InfoSection = styled.div`
  width: 100%;
  padding: 2rem;
  text-align: center;
  background-color: #eaeaea;
  color: #555;
  font-size: 0.9rem;
`;

const DummyContent = styled.div`
  height: 700px;
  background-color: #f9f9f9;
`;
