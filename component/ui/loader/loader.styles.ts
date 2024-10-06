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

// Full-screen overlay with dark background and blur effect
export const Overlay = styled.div`
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  // background-color: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(5px);
  z-index: 9999999;
  display: flex;
  justify-content: center;
  align-items: center;
`;

// Center the loader inside the overlay
export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100px;
  height: 100px;
`;

// Spinning loader image
export const LoadingImg = styled(Image)`
  width: 50px;
  height: 50px;
  object-fit: cover;
  animation: ${spinAnimation} 2s linear infinite;
`;
