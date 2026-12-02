import {
  Navbar,
  Nav,
  Container,
} from 'react-bootstrap';

import { Link } from 'react-router';

import gatherelleLogo
  from '../assets/Gatherelle_Logo.png';

function Header() {

  return (

    <Navbar
      expand="lg"
      className="gatherelle-navbar"
    >

      <Container>

        <Navbar.Brand
          as={Link}
          to="/"
          className="
            gatherelle-brand
            d-flex
            align-items-center
            gap-2
          "
        >

          <img
            src={gatherelleLogo}
            alt="Gatherelle logo"
            className="gatherelle-logo"
          />

          <span>
            Gatherelle
          </span>

        </Navbar.Brand>


        <Navbar.Toggle
          aria-controls="main-navbar"
        />


        <Navbar.Collapse
          id="main-navbar"
        >

          <Nav className="ms-auto">

            <Nav.Link
              as={Link}
              to="/"
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/planners"
            >
              Find a Planner
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/help"
            >
              Help Center
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/admin/login"
            >
              Admin
            </Nav.Link>

          </Nav>

        </Navbar.Collapse>

      </Container>

    </Navbar>

  );
}

export default Header;