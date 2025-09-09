import React from "react";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Button from "react-bootstrap/Button";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import styles from "./Header.module.css";
const Header = () => {
  return (
    <div className={styles.main}>
      <Form className="d-flex justify-content-between">
        <span className={styles.search}>
          <Form.Control
            type="search"
            placeholder="Search"
            aria-label="Search"
          />
          <Button variant="outline-success">Search</Button>
        </span>
        <div className={styles.profilelogo}>RS</div>
      </Form>
    </div>
  );
};

export default Header;
