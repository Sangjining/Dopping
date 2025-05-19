import styled from "styled-components";
import { motion } from "framer-motion";
import '../index.css';
import React from "react";

const Button = styled(motion.button)`
  display: flex;
  justify-content: center;
  justify-self: ${(props) => props.justifySelf || "auto"};
  align-items: center;
  width: ${(props) => props.width || "100%"};
  height: ${(props) => props.height || "100%"};
  background-color: ${(props) => props.bgColor};
  color: ${(props) => props.textColor};
  text-align: center;
  border-radius: ${(props) => props.borderRadius || "2px"};
  padding: ${(props) => props.padding || "10px 112px"};
  font-weight: bold;
  letter-spacing: 0.1rem;
  font-family: ${(props) => props.fontFamily || "var(--kr-font)"};
  margin: ${(props) => props.margin || " 4px 0"};
  font-size:  ${(props) => props.fontSize || "2rem"};
  border: 2px solid ${(props) => props.borderColor};
  min-width: ${(props) => props.minWidth || "auto"};
  transition: all 0.13s ease;
`;

const hoverEffects = {
  Btn : {
    backgroundColor: "rgb(255,255,255)",
    color: "var(--darkblue-color)",
    borderColor: "var(--darkblue-color)",
  },
  Cancel : {
    backgroundColor: "var(--darkblue-color)",
    color: "rgb(255,255,255)",
    borderColor: "var(--darkblue-color)",
  },
  White : {
    backgroundColor: "white",
    color: "rgb(0,0,0)",
    borderColor: "rgb(0,0,0)",
  },
  Black : {
    backgroundColor: "rgb(0,0,0)",
    color: "rgb(255,255,255)",
    borderColor: "rgb(0,0,0)",
  },
  Green : {
    backgroundColor: "#436446",
    color : "white",
    borderColor :"#436446",
  },
  adminWhite : {
    backgroundColor : "white",
    color: "#436446"
  }
}

export const Btn = ({text, width, height, onClick, fontSize, padding, fontFamily,margin}) => (
  <Button
    bgColor="var(--darkblue-color)"
    borderColor="var(--darkblue-color)"
    textColor= "#ffffff"
    whileHover={hoverEffects.Btn}
    onClick={onClick}
    width={width}
    height={height}
    fontSize={fontSize}
    padding={padding}
    fontFamily={fontFamily}
    margin={margin}
  >{text}
  </Button>
);

export const WhiteBtn = ({text,textAlign,width, height, onClick,fontSize,padding,fontFamily,margin}) => (
  <Button
    bgColor="white"
    borderColor="var(--darkblue-color)"
    textColor= "var(--darkblue-color)"
    whileHover={hoverEffects.Cancel}
    borderRadius = "2px"
    onClick={onClick}
    width={width}
    height={height}
    fontSize={fontSize}
    padding={padding}
    fontFamily={fontFamily}
    margin={margin}
  >{text}
  </Button>
);

export const CheckBtn = ({text, width, height, onClick,fontSize,padding,fontFamily}) => (
  <Button
    bgColor="var(--darkblue-color)"
    textColor= "#ffffff"
    whileHover={hoverEffects.Btn}
    borderRadius = "9px"
    onClick={onClick}
    width={width}
    height={height}
    fontSize={fontSize}
    padding={padding}
    fontFamily={fontFamily}
  >{text}
  </Button>
);

export const CancelBtn = ({text, width, height, onClick,fontSize,padding,fontFamily}) => (
  <Button
    bgColor="white"
    borderColor="var(--darkblue-color)"
    textColor= "var(--darkblue-color)"
    whileHover={hoverEffects.Cancel}
    borderRadius = "9px"
    onClick={onClick}
    width={width}
    height={height}
    fontSize={fontSize}
    padding={padding}
    fontFamily={fontFamily}
  >{text}
  </Button>
);

export const ProductBtn1 = ({text, width, height, onClick,fontSize,padding,fontFamily, justifySelf}) => (
  <Button
  bgColor="black"
  borderColor="black"
  textColor= "white"
  whileHover={hoverEffects.White}
  borderRadius = "2px"
  onClick={onClick}
  width={width}
  height={height}
  fontSize={fontSize}
  padding={padding}
  fontFamily={fontFamily}
  justifySelf={justifySelf}
  >
    {text}
  </Button>
);

export const ProductBtn2 = ({text, width, height, onClick,fontSize,padding,fontFamily, margin}) => (
  <Button
  bgColor="white"
  borderColor="black"
  textColor= "black"
  whileHover={hoverEffects.Black}
  borderRadius = "2px"
  onClick={onClick}
  width={width}
  height={height}
  fontSize={fontSize}
  padding={padding}
  fontFamily={fontFamily}
  margin ={margin}
  >
    {text}
  </Button>
);

export const ClickBtn = ({
  text,
  textAlign,
  width,
  height,
  fontSize,
  padding,
  fontFamily,
  active,
  handleClick,
  clicked
}) => {
  const currentStyles = clicked
    ? hoverEffects.Cancel
    : {
        backgroundColor: "white",
        color: "var(--darkblue-color)",
        borderColor: "var(--darkblue-color)",
      };

  return (
    <Button
      style={{
        backgroundColor: currentStyles.backgroundColor,
        color: currentStyles.color,
        borderColor: currentStyles.borderColor,
      }}
      borderRadius="2px"
      width={width}
      height={height}
      fontSize={fontSize}
      padding={padding}
      fontFamily={fontFamily}
      onClick={handleClick}
    >
      {text}
    </Button>
  );
};

export const TapBtn = ({
  text,
  textAlign,
  width,
  height,
  fontSize,
  padding,
  fontFamily,
  isActive,
  onTap,
  minWidth
}) => {
  const normal = isActive
    ? hoverEffects.Black
    : {
        backgroundColor: "white",
        color: "black",
        borderColor: "black",
      };

  return(
    <Button
    style={{
      backgroundColor: normal.backgroundColor,
      color: normal.color,
      borderColor: normal.borderColor,
    }}
    minWidth={minWidth}
    borderRadius="2px"
    width={width}
    height={height}
    fontSize={fontSize}
    padding={padding}
    fontFamily={fontFamily}
    onClick={onTap}>{text}</Button>
  )
}

export const AdminBtn1 =  ({text, width, height, onClick,fontSize,padding,fontFamily, margin}) => (
  <Button
  bgColor="#436446"
  borderColor="#436446"
  textColor= "white"
  whileHover={hoverEffects.adminWhite}
  borderRadius = "2px"
  onClick={onClick}
  width={width}
  height={height}
  fontSize={fontSize}
  padding={padding}
  fontFamily={fontFamily}
  margin ={margin}
  >
    {text}
  </Button>
);

export const AdminBtn2 =  ({text, width, height, onClick,fontSize,padding,fontFamily, margin}) => (
  <Button
  bgColor="white"
  borderColor="#436336"
  textColor= "#436446"
  whileHover={hoverEffects.Green}
  borderRadius = "2px"
  onClick={onClick}
  width={width}
  height={height}
  fontSize={fontSize}
  padding={padding}
  fontFamily={fontFamily}
  margin ={margin}
  >
    {text}
  </Button>
);
