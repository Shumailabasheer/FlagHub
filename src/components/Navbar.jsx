import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';


export default function AppNavbar() {
  return (
    <Navbar bg="" variant="dark" expand="lg" className="py-3 shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 text-secondary">
          FlagHub
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto text-secondary">
            <Nav.Link as={Link} to="/"> Home</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}