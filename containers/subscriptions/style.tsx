import styled from "styled-components";

export const Container = styled.div`
  padding: 15vh 8% 5%;
`;

export const Heading = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 50%;
  margin: auto;

  @media screen and (max-width: 768px) {
    width: 100%;
  }
`;
export const SubscriptionTab = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: var(--primary-20);
  width: 30%;
  padding: 10px;
  cursor: pointer;
  border-radius: 12px;
  margin: auto;
  margin-bottom: 30px;

  @media screen and (max-width: 768px) {
    width: 100%;
  }
`;

export const SubTitle = styled.div`
  background: var(--primary-20);
  padding: 10px 15px;
  border-radius: 10px;
  /* width: 120px; */
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    background: white;
  }
`;

export const Title = styled.h3`
  font-size: 34px;
  margin-bottom: 30px;

  @media screen and (max-width: 768px) {
    font-size: 18px;
  }
`;

export const Subtitle = styled.p`
  font-size: 20px;
  margin-bottom: 20px;
  @media screen and (max-width: 768px) {
    font-size: 14px;
  }
`;

export const PlanContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  align-items: stretch;
  gap: 20px;
  width: 100%;
  margin: 10vh auto;

  @media screen and (max-width: 768px) {
    width: 100%;
    flex-direction: column;
    gap: 40px;
  }
`;
export const PlanCard = styled.div`
 border: 3px solid var(--color2-20);
  background: var(--color2-20);
  padding: 20px;
  border-radius: 12px;
  width: 100%;
  max-width: 300px;
  position: relative;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;


.plan{
 

  &::before {
    content: "save 10% and 2hrs";
    position: absolute;
    top: -5%;
    left: -3px;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
    padding: 10px;
    width: 95.5%;
    background: var(--color2);
    color: #fff;
  }

  h3 {
    font-size: 34px;
    text-transform: capitalize;
    letter-spacing: 1px;
    margin-bottom: 10px;
  }

  p {
    font-size: 20px;
    text-align: center;
    color: var(--color2);
  }

  hr {
    border: 3px solid var(--color2-20);
    margin: 20px 0;
  }

  ul {
    list-style: none;
    display: grid;
    grid-gap: 30px;
    margin: 20px 0;
    font-size: 16px;

    li {
      display: flex;
      align-items: center;
      gap: 15px;

      .icon {
        font-size: 17px;
        color: var(--color2);
      }
    }
  }
}

  button {
    padding: 10px 25px;
    border-radius: 12px;
    width: 100%;
    border: none;
    outline: none;
    background: var(--color2);
    color: #fff;
  }

  @media screen and (max-width: 768px) {
    width: 100%;
    max-width: 100%;
  }
`;

export const Custom = styled.div`
    border: 3px solid var(--primary-20);
    background: var(--primary-20);
    padding: 20px;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 15px;

    .content{
      margin-top: 20px;
      font-size: 18px;
      line-height: 30px;
    }

`;