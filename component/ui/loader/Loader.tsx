import { assets } from "@/public/assets";
import { Overlay, Container, LoadingImg } from "./loader.styles";

const Loader = () => {
  return (
    <Overlay>
      <Container>
        <LoadingImg src={assets.favicon} width={100} height={100} alt="loader" />
      </Container>
    </Overlay>
  );
};

export default Loader;
