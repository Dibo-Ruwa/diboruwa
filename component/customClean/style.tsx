import styled from "styled-components";

export const Container = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 20px;
  height: auto;
  display: flex;
  flex-direction: column;

  h2 {
    margin-bottom: 20px;
    font-size: 22px;
  }

  p {
    color: var(--content);
    margin-bottom: 30px;
  }
`;
export const MultiSelectWrapper = styled.div`
  position: relative;
  display: inline-block;
  margin-right: 10px;
  border-radius: 8px;
  width: 100%;
  /* height: 100%; */
`;

export const MultiSelectDropdown = styled.div`
  position: absolute;
  border: 1px solid #ccc;
  max-height: 150px;
  overflow-y: auto;
  background-color: #fff;
  z-index: 1;
  font-size: 18px;
  width: 100%;
  border-radius: 12px;
  top: 105%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  &::-webkit-scrollbar {
    width: 5px; /* Width of the scrollbar */
  }

  &::-webkit-scrollbar-track {
    background: var(
      --primary-20
    ); /* Track color (the background behind the scrollbar) */
  }

  &::-webkit-scrollbar-thumb {
    background: var(
      --primary-20
    ); /* Thumb color (the draggable part of the scrollbar) */
    border-radius: 20px; /* Rounded corners on the thumb */
  }
`;

export const MultiSelectOption = styled.div`
  padding: 7px 20px;
  font-size: 14px;
  background-color: var(--primary-20);
`;

export const SelectedOptions = styled.div`
  display: grid;
  gap: 10px;
  margin: 10px;
  max-height: 150px;
  overflow-y: auto;
  &::-webkit-scrollbar {
    width: 2px; /* Width of the scrollbar */
  }

  &::-webkit-scrollbar-track {
    background: var(
      --primary-20
    ); /* Track color (the background behind the scrollbar) */
  }

  &::-webkit-scrollbar-thumb {
    background: var(
      --primary-20
    ); /* Thumb color (the draggable part of the scrollbar) */
    border-radius: 20px; /* Rounded corners on the thumb */
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #555; /* Thumb color on hover */
  }
`;

export const MultiSelectButton = styled.button`
  display: flex;
  align-items: center;

  padding: 2px 5px;
  font-size: 18px;
  background-color: var(--primary-20);
  width: 100%;
  color: #000000;
  border: none;
  cursor: pointer;
  text-align: left;
  border-radius: 8px;
  transition: all 0.5s ease;

  button {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    background: #fff;
    border-radius: 8px;
    outline: none;
    border: none;
    transition: all 0.5s ease;
    color: var(--primary);

    &:hover {
      background-color: var(--primary-20);
      color: #fff;
    }
  }
`;

export const CustomInput = styled.input`
  height: 100%;
  width: 100%;
  background: transparent;
  padding: 15px 20px;
  outline: none;
  border: none;
`;

export const Counter = styled.div`
  display: flex;
  align-items: center;
  margin-top: 4px;
  gap: 8px;
`;

export const CounterButton = styled.button`
  width: 20px;
  height: 20px;
  background-color: var(--primary);
  border-radius: 5px;
  color: #fff;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s;
  &:hover {
    background-color: #0056b3;
  }
`;

export const ItemInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ccc;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 14px;
  background-color: var(--primary-20);
`;

export const ItemName = styled.span`
  flex-grow: 1;
  padding: 0 8px;
`;

export const Notification = styled.div`
  color: #ff0000;
  margin-top: 10px;
`;
export const QuoteButton = styled.button`
  background: var(--primary);
  padding: 15px 20px;
  border-radius: 8px;
  color: #fff;
  margin-top: auto;
  width: 100%;
  margin-left: auto;
  outline: none;
  border: none;
  cursor: pointer;

  &:disabled {
    background: var(--primary-20);
  }
`;