import React from 'react';
import styled from 'styled-components';
import BannerSlider from '../main/BannerSlider'; 
import { Link } from 'react-router-dom';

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
          <Link
    key={index}
    to={`/product/${product.id}`}
    style={{ textDecoration: 'none', color: 'inherit' }}
  >
          <ProductCard key={index}>
            <ProductImage src={product.image} alt={product.name} />
            <ProductName>{product.name}</ProductName>
            <ProductPrice>{product.price.toLocaleString()}원</ProductPrice>
          </ProductCard>
          </Link>
        ))}
      </ProductGrid>


  <SectionTitle>✨ Dopping Pick</SectionTitle>
  <ProductGrid>
    <ProductCard>
      <ProductImage src="https://www.spao.com/web/product/medium/202501/509ea97dae9251c75a8eba9e8df02f1f.jpg" />
      <ProductName>NO.1: 레귤러핏 반팔티</ProductName>
      <ProductPrice>₩15,900</ProductPrice>
    </ProductCard>
    <ProductCard>
      <ProductImage src="https://www.spao.com/web/product/medium/202503/6542244ae366a4101fae3e2365de3603.jpg" />
      <ProductName>NO.2:NEWPORK 민소매</ProductName>
      <ProductPrice>₩15,920</ProductPrice>
    </ProductCard>
    <ProductCard>
      <ProductImage src="https://www.spao.com/web/product/medium/202504/b8eb34283276dcbb32f325eeb032010d.jpg" />
      <ProductName>NO.3:스프라이프 반팔티</ProductName>
      <ProductPrice>₩20,720</ProductPrice>
    </ProductCard>
    <ProductCard>
      <ProductImage src="https://www.spao.com/web/product/medium/202504/cc39333185d142fb255675ecf7defad8.jpg" />
      <ProductName>NO.4:세미 크롭 루즈핏 반팔티</ProductName>
      <ProductPrice>₩17,900</ProductPrice>
    </ProductCard>
        <ProductCard>
      <ProductImage src="https://www.spao.com/web/product/medium/202503/43c045d12309d8cdcebac3f2c39af221.jpg" />
      <ProductName>NO.5:래글런 셔링 크롭 반팔티</ProductName>
      <ProductPrice>₩20,720</ProductPrice>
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
    id:1,
    image: 'https://www.spao.com/web/product/small/202504/eb781f20301ae6ab7961f58a9afc79d0.jpg',
    name: '세미 크롭 슬림 반팔티',
    price: 17910,
  },
  {
    id:2,
    image: 'https://www.spao.com/web/product/small/202504/0bd895864dcbf38c02425864e9291c57.jpg',
    name: '썸머 카디건',
    price: 20930,
  },
  {
    id:3,
    image: 'https://www.spao.com/web/product/small/202504/ca0c87c57a82f3844056e78dd1cd6bcd.jpg',
    name: '루즈핏 반팔 티',
    price:19900,
  },
  {
    id:4,
    image: 'https://www.spao.com/web/product/small/202504/1cd5551f16c2198088dcf697ff2ed4a4.jpg',
    name: '린넨 오버핏 반팔 셔츠',
    price: 27930,
  },
  {
    id:5,
    image: 'https://www.spao.com/web/product/small/202504/7602b61ee1df77ade6ab7b36b45bd623.jpg',
    name: '폴로 칼라 반팔티',
    price: 29900,
  },
  {
    id:6,
    image: 'https://www.spao.com/web/product/small/202504/626c6e7d4c9e3323fb97e542663661ff.jpg',
    name: '옥스포드 오비핏 반팔 셔츠',
    price: 25130,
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
  padding: 0.5rem;
  text-align: center;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.08);
`;

const ProductImage = styled.img`
  width: 100%;
  height: 9800;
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
