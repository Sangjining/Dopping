import React from 'react';
import styled from 'styled-components';
import FooterLogo from '../../assets/FooterLogo.svg'; // 경로는 프로젝트 구조에 맞게 수정하세요



const FooterContainer = styled.footer`
  width: 100%;
  height: 120px;
  background-color: #EDEDED;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 100; /* 필요한 경우 조정 */
`;

const Logo = styled.img`
  position: absolute;
  bottom: 20px;
  right: 40px;
  width: 150px;
  height: auto;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <Logo src={FooterLogo} alt="Footer Logo" />
    </FooterContainer>
  );
};

export default Footer;