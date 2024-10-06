"use client";

import Image from "next/image";
import styled, { keyframes } from "styled-components";

// Create spin animation
const spinAnimation = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

// Container for inner loader (no background or blur)
export const InnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 100px;
  
`;

// Spinning loader image
export const InnerLoadingImg = styled(Image)`
  width: 50px;
  height: 50px;
  object-fit: cover;
  animation: ${spinAnimation} 2s linear infinite;
`;
