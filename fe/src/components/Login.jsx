import React, { useState, useEffect } from "react";
import styles from "./Login.module.css";
import Button from "react-bootstrap/Button";
import axios from "axios";
import Spinner from "react-bootstrap/Spinner";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailExist, setEmailExist] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    if (password !== confirmPassword) {
      return alert("Password must matched");
    }
    try {
      const result = await axios.post("http://localhost:3000/user/register", {
        email: email,
        password: password,
      });
      console.log("result", result);
      alert(result.data.message);
      if (result.data.message === "User already  exists") {
        setIsLoading(false);
        return setEmailExist(true);
      }
      if (result && result.data && result.data.message) {
        localStorage.setItem("email", result?.data?.result?.email);
      }
      navigate("/");
    } catch (err) {
      console.log("internal error", err);
    }
    setIsLoading(false);
  };

  const handleLogin = async () => {
    if (password !== confirmPassword) {
      return alert("Password must matched");
    }
    setIsLoading(true);
    try {
      const result = await axios.post("http://localhost:3000/user/signin", {
        email: email,
        password: password,
      });
      console.log("result", result.data);
      if (result.data.message === "SignIn successfully") {
        localStorage.setItem("email", result?.data?.email);
        navigate("/");
      }
      setIsLoading(false);
    } catch (err) {
      console.log("internal error", err);
      if(err && err.response && err.response.data && err.response.data.message){
        alert(err.response.data.message)
      }
    }
    setIsLoading(false);
  };
  return (
    <div className={styles.main}>
      <div className={styles.form}>
        <div className={`${styles["content-center"]} ${styles.space}`}>
          <h1>{emailExist === true ? "Login" : "Sign Up"}</h1>
        </div>
        <div>
          <h4>Email</h4>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <h4>Password</h4>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <h4>Confirm Password</h4>
          <input
            type="text"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        {isLoading === false && (
          <div className={`${styles["content-center"]} ${styles.space}`}>
            {emailExist === true ? (
              <Button variant="info" onClick={handleLogin}>
                Login
              </Button>
            ) : (
              <Button variant="info" onClick={handleSubmit}>
                Sign Up
              </Button>
            )}
          </div>
        )}
        {isLoading === true && (
          <div className={`${styles["content-center"]} ${styles.space}`}>
            <Button variant="primary" disabled>
              <Spinner
                as="span"
                animation="grow"
                size="sm"
                role="status"
                aria-hidden="true"
              />
              Loading...
            </Button>
          </div>
        )}
        <div className={styles["content-center"]}>
          {emailExist === true ? (
            <p
              onClick={() => {
                setEmailExist(false);
              }}
            >
              Create an account?
            </p>
          ) : (
            <p
              onClick={() => {
                setEmailExist(true);
              }}
            >
              Account already exist?
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
