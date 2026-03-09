import { useState } from "react";
import {
  Container,
  Nav,
  Navbar,
  NavDropdown,
  Form,
  Button,
} from "react-bootstrap";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
// import "./navbar.css";

function NavbarComponent() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [showCategory, setShowCategory] = useState(false);

  const toggleMenu = () => {
    if (open) {
      setClosing(true);
      setTimeout(() => {
        setOpen(false);
        setClosing(false);
      }, 350); // durasi sama dengan CSS transition
    } else {
      setOpen(true);
    }
  };

  return (
    <>
      {/* overlay saat mobile menu terbuka */}
      {open && <div className="mobile-overlay" onClick={toggleMenu}></div>}

      <Navbar expand="lg" className="navbar-custom container" expanded={open}>
        <Container>
          {/* Logo */}
          <Navbar.Brand href="#">Library</Navbar.Brand>

          {/* Toggle Button */}
          <button className="toggle-btn d-lg-none" onClick={toggleMenu}>
            <div className={`icon-wrapper ${open ? "open" : ""}`}>
              <RxHamburgerMenu className="icon hamburger" />
              <RxCross2 className="icon cross" />
            </div>
          </button>

          {/* Menu / Collapse */}
          <Navbar.Collapse
            className={`menu ${open ? "show-menu" : ""} ${closing ? "closing" : ""}`}
          >
            <Nav className="mx-auto text-center">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">Books</Nav.Link>

              <NavDropdown
                title="Category"
                className={`nav-category ${showCategory ? "show" : ""}`}
                onClick={(e) => {
                  e.preventDefault(); // cegah link default
                  setShowCategory(!showCategory);
                }}
                show={showCategory}
                onMouseEnter={() => setShowCategory(true)}
                onMouseLeave={() => setShowCategory(false)}
              >
                <NavDropdown.Item>Drama</NavDropdown.Item>
                <NavDropdown.Item>Action</NavDropdown.Item>
                <NavDropdown.Item>Romance</NavDropdown.Item>
                <NavDropdown.Item>Horror</NavDropdown.Item>
              </NavDropdown>

              <Nav.Link href="#">Romance</Nav.Link>
            </Nav>

            {/* Search */}
            <Form className="d-flex mt-3 mt-lg-0">
              <Form.Control
                type="search"
                placeholder="Search..."
                className="me-2"
              />
              <Button variant="outline-primary">Search</Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default NavbarComponent;
