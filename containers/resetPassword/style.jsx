import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 20vh 8%;
  min-height: 80vh;

  @media screen and(max-width: 768px) {
    height: 100vh;
  }
`;
export const Header = styled.div`
  h3 {
    font-size: 24px;
    font-weight: 700;
    margin-bottom: 10px;
  }

  p {
    font-size: 18px;
  }

  @media screen and(max-width: 768px) {
    h3 {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 10px;
    }

    p {
      font-size: 14px;
    }
  }
`;
export const Form = styled.form`
  border: 1px solid var(--primary);
  padding: 20px;
  border-radius: 12px;
  display: grid;
  gap: 20px;
  max-width: 555px;
  margin: auto;

  @media screen and (max-width: 768px) {
    width: 100%;
  }
`;
export const InputField = styled.div``;
export const Button = styled.button`
  outline: none;
  padding: 15px;
  border-radius: 8px;
  background: ${({ disabled }) => (disabled ? "var(--primary-20)" : "var(--primary)")};
  color: white;
  border: none;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
  transition: background 0.3s ease, opacity 0.3s ease;

  &:hover {
    background: ${({ disabled }) => (disabled ? "var(--primary-20)" : "var(--primary-dark)")};
  }
`;