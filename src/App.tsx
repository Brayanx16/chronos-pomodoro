import { Container } from "./components/Container";
import { Logo } from "./components/Logo";

import "./styles/global.css";
import "./styles/thema.css";

export function App() {
  return (
    <>
      <Container>
        <Logo />
      </Container>

      <Container>MENU</Container>
    </>
  );
}
