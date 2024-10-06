"use client";

import Image from "next/image";
import styled, { keyframes } from "styled-components";

const spinAnimation = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

export const Container = styled.div`
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.5); /* Semi-transparent background */
  z-index: 99999999; /* Ensure it's above everything */

  /* Blur the content behind the loader */
  backdrop-filter: blur(10px); 
  -webkit-backdrop-filter: blur(10px); /* Safari support */

  .image {
    width: 50px;
    height: 50px;
    position: relative;
    margin: auto;
  }
`;

export const LoadingImg = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: ${spinAnimation} 3s linear infinite;
`;
