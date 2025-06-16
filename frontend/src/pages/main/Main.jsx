import React, { useEffect } from 'react';
import styled from 'styled-components';
import BannerSlider from '../main/BannerSlider'; 
import { Link } from 'react-router-dom';
import { useProductStore } from '../../store/productStore';
import { useMainImageStore } from '../../store/mainImageStore'; // 🔥 Dopping Pick용
import useFundingStore from '../../store/fundingStore';

const Main = () => {
  const products = useProductStore((state) => state.products);
  const fetchProducts = useProductStore((state) => state.fetchProducts);

  const mainImages = useMainImageStore((state) => state.mainImages);
  const fetchMainImages = useMainImageStore((state) => state.fetchMainImages);

  const fundings = useFundingStore((state) => state.fundings);
  const fetchFundings = useFundingStore((state) => state.fetchFundings);
  const approvedFundings = fundings.filter((f) => f.status === 'approved');

  useEffect(() => {
    fetchProducts();
    fetchMainImages();
    fetchFundings();
  }, [fetchProducts, fetchMainImages, fetchFundings]);

  return (
    <MainWrapper>
      <BannerSlider />

      <SearchSection>
        <SearchInput type="text" placeholder="상품을 검색해보세요" />
        <SearchButton>검색</SearchButton>
      </SearchSection>

      {/* 🔥 상품 베스트 */}
      <SectionTitle>🔥 상품 베스트</SectionTitle>
      <ProductGrid>
        {products.map((product, index) => (
          <Link
            key={index}
            to={`/product/${product.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <ProductCard>
              <ProductImage
                src={Array.isArray(product.image) ? product.image[0] : product.image}
                alt={product.name}
              />
              <ProductName>{product.name}</ProductName>
              <ProductPrice>{product.price.toLocaleString()}원</ProductPrice>
            </ProductCard>
          </Link>
        ))}
      </ProductGrid>

      {/* ✨ Dopping Pick */}
      <SectionTitle>✨ Dopping Pick</SectionTitle>
      <ProductGrid>
        {mainImages.map((product, index) => (
          <ProductCard key={index}>
            <ProductImage src={product.image} alt={product.name} />
            <ProductName>{product.name}</ProductName>
            <ProductPrice>{product.price.toLocaleString()}원</ProductPrice>
          </ProductCard>
        ))}
      </ProductGrid>

      {/* ✨ Funding Pick */}
      <SectionTitle>✨ Funding Pick</SectionTitle>
      <ProductGrid>
        {approvedFundings.map((funding) => (
          <ProductCard key={funding.fundingId}>
            <ProductImage
              src={funding.imagePreview || '/images/default.jpg'}
              alt={funding.title}
            />
            <ProductName>{funding.title}</ProductName>
            <ProductPrice>
              {funding.currentAmount
                ? `${funding.currentAmount.toLocaleString()}원 모금됨`
                : `${funding.goalAmount.toLocaleString()}원 목표`}
            </ProductPrice>
          </ProductCard>
        ))}
      </ProductGrid>

      <DummyContent />
      <InfoSection>ⓒ 2025 Dopping. All rights reserved.</InfoSection>
    </MainWrapper>
  );
};

export default Main;


// styled-components


const MainWrapper = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  margin-top: 10px;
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
  height: 600px;
  background-color: #f9f9f9;
`;