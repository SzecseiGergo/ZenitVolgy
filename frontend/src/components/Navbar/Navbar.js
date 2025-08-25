import { useContext } from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { AuthContext, logout } from '../../contexts/AuthContext';

function NavBar() {
  const { user, dispatch } = useContext(AuthContext);

  return (
    <>
      <Navbar key="sm" expand="sm" className="sticky-top bg-blue">
        <Container fluid>
          <NavLink to="/" className="poppins h3 m-0 brand text-decoration-none text-light">
            <span className="orange">Anim</span>
            ALL
          </NavLink>
          <div className="d-flex justify-content-end">
            <Navbar.Toggle aria-controls="offcanvasNavbar-expand-sm" />
            <Navbar.Offcanvas
              id="offcanvasNavbar-expand-sm"
              aria-labelledby="offcanvasNavbarLabel-expand-sm"
              placement="top"
            >
              <Offcanvas.Header closeButton className="bg-blue">
                <Offcanvas.Title id="offcanvasNavbarLabel-expand-sm">
                  <NavLink to="/" className="poppins h3 m-0 brand text-decoration-none text-light">
                    <span className="orange">Anim</span>
                    ALL
                  </NavLink>
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body className="bg-blue overflow-visible">
                <Nav className="justify-content-end flex-grow-1 pe-3">
                  {user ? (
                    <div className="d-flex justify-content-end align-items-sm-center flex-column flex-sm-row my-sm-2">
                      <NavLink to="/home" className="d-flex px-2 py-1 text-decoration-none navIcon">
                        <i className="bi bi-house " />
                        <span className="ms-1 details-info ">Főoldal</span>
                      </NavLink>
                      <NavLink to="/cart" className="d-flex px-2 py-1 text-decoration-none navIcon">
                        <i className="bi bi-cart3 " />
                        <span className="ms-1 details-info">Kosár</span>
                      </NavLink>
                      <NavLink to="/profile" className="d-flex px-2 py-1 text-decoration-none navIcon">
                        <i className="bi bi-person" />
                        <span className="ms-1">{user?.firstName}</span>
                      </NavLink>
                      <NavLink to="/" className="d-flex px-2 py-1 text-decoration-none navIcon" onClick={() => logout(dispatch)}>
                        <i className="bi bi-box-arrow-in-right" />
                        <span className="ms-1 details-info">Kijelentkezés</span>
                      </NavLink>
                    </div>
                  ) : (
                    <>
                      <NavLink to="/registration" className="text-decoration-none brand poppins h6 text-light m-sm-0  align-self-center ">
                        Regisztráció |
                      </NavLink>
                      <NavLink to="/login" className="text-decoration-none brand poppins h6 orange ms-1 m-0 align-self-center ">
                        Bejelentkezés
                      </NavLink>
                    </>
                  )}
                </Nav>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </div>
        </Container>
      </Navbar>
    </>

  );
}

export default NavBar;
