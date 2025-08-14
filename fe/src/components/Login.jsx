import React,{useState,useEffect} from "react";
import styles from "./Login.module.css";
import Button from "react-bootstrap/Button";
import axios from 'axios'

const Login = () => {
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [confirmPassword,setConfirmPassword] = useState("")

  const handleSubmit =async (e)=>{
    e.preventDefault();
    try{
      const result = await axios.post("http://localhost:3000/user/register",{
        email:email,
        password:password,
      })
      console.log("result",result)
    }catch(err){
      console.log("internal error",err)
    }
  }
  return (
    <div className={styles.main}>
      <div className={styles.form}>
        <div className={`${styles["content-center"]} ${styles.space}`}>
          <h1>Login</h1>
        </div>
        <div>
          <h4>Email</h4>
          <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        </div>
        <div>
          <h4>Password</h4>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <div>
          <h4>Confirm Password</h4>
          <input type="text" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} />
        </div>
        <div className={`${styles["content-center"]} ${styles.space}`}>
          <Button variant="info" onClick={handleSubmit}>Sign Up</Button>
        </div>
        <div className={styles["content-center"]}>
          <p>Create an account?</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
