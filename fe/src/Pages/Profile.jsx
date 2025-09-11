import React from "react";
import styles from "./Profile.module.css";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("email");
    navigate("/login");
  };
  return (
    <div className={styles.main}>
      <header className={styles.header}>
        <h4>Profile</h4>
        <Button variant="primary" onClick={handleLogout}>
          Logout
        </Button>
      </header>
      <div></div>
    </div>
  );
};

export default Profile;
