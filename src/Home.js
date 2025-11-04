import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { AuthContext } from "./AuthContext";

function Home() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <Navbar expand="lg" bg="light" variant="light" className="shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-primary">
            MyReactApp
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/about">
                About
              </Nav.Link>
              <Nav.Link as={Link} to="/contact">
                Contact
              </Nav.Link>

              {!user ? (
                <NavDropdown title="Account" id="basic-nav-dropdown">
                  <NavDropdown.Item as={Link} to="/signin">
                    Sign In
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/signup">
                    Sign Up
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <NavDropdown title={user.name || "Account"} id="user-nav-dropdown">
                  <NavDropdown.Item as={Link} to="/profile">
                    My Profile
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container
        fluid
        className="d-flex flex-column align-items-center justify-content-center text-center"
        style={{
          height: "90vh",
          background: "linear-gradient(to bottom right, #e3f2fd, #f1f8e9)",
        }}
      >
        <h1 className="mb-4 fw-bold display-5 text-dark">
          Welcome {user ? user.name : "to Our App"}
        </h1>
        <p className="mb-5 text-secondary fs-5">
          Your one-stop platform for seamless experiences.
        </p>
      </Container>
    </>
  );
}

export default Home;
