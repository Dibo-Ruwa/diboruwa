import favicon from "@/assets/FAVICON.png";
import { Container, LoadingImg } from "./loader.styles";

const Loader = () => {
  return (
    <Container>
      <div className="image">
              <LoadingImg src={favicon} width={100} height={100} alt="loader" />

      </div>
    </Container>
  );
};

export default Loader;
