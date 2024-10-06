import { assets } from "@/public/assets";
import { InnerContainer, InnerLoadingImg } from "./style";

const InnerLoader = () => {
  return (
    <InnerContainer>
      <InnerLoadingImg src={assets.favicon} width={100} height={100} alt="loader" />
    </InnerContainer>
  );
};

export default InnerLoader;
