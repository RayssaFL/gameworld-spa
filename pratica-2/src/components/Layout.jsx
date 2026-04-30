import NavNavbar from "./Navbar";
import { Container } from "react-bootstrap";

function Layout({ children }) {
  return (
    <>
      <NavNavbar />
      <Container className="mt-4">{children}</Container>
      <footer className="text-center mt-5 mb-3 text-muted">
        <small>GameWorld © 2026</small>
      </footer>
    </>
  );
}

export default Layout;