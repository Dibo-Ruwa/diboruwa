"use client";

import styled from "styled-components";

export const Container = styled.div`
  padding: 15vh 8% 5%;
  position: relative;
`;

export const BackBtn = styled.div`
  margin-bottom: 30px;

   .back{
    padding: 10px 25px;
  border-radius: 8px;
  border: 1px solid var(--primary);
  outline: none;
  background: transparent;
  color: var(--primary);
  display: flex;
  width: 120px;
  align-items: center;
  gap: 7px;
  cursor: pointer;
   text-decoration: none;

   svg{
   margin-bottom: -2px;
   }

  &:hover {
    border: 1px solid var(--primary);

    color: var(--primary);
  }}
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 50%;
  margin: auto;
  position: relative;
  padding: 50px;
  border: 1px solid var(--primary-20);
  border-radius: 20px;

  @media screen and (max-width: 900px) {
    width: 100%;
    padding: 30px 20px;
  }
`;
export const FormControl = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
  @media screen and (max-width: 900px) {
    flex-direction: column;
    gap: 20px;
  }
`;

export const EditBtn = styled.button`
  outline: none;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--primary);
  color: white;
  position: absolute;
  top: -10px;
  right: -10px;
  transition: all 0.5s ease;
  cursor: pointer;

  &:hover {
    background: var(--primary);
  }
`;

export const EditBtn2 = styled.button`
  outline: none;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--primary);
  color: white;

  transition: all 0.5s ease;
  cursor: pointer;

  &:hover {
    background: var(--primary);
  }
`;

export const Editcont = styled.button`
outline: none;
  border: none;
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 20px;
  background: transparent;
  transition: all 0.5s ease;
  cursor: pointer;
`;

export const SaveButton = styled.button`
  outline: none;
  padding: 15px;
  border-radius: 8px;
  background: var(--primary);
  color: white;
  border: none;
  cursor: pointer;
  &:disabled {
    background: var(--primary-20);
  }
`;
