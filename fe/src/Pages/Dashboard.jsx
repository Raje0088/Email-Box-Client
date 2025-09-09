import React,{useState} from "react";
import styles from "./Dashboard.module.css";
import Button from "react-bootstrap/Button";
import Header from "./Header";
import ComposeEmail from "../components/ComposeEmail";
import Inbox from "../components/Inbox";

const Dashboard = () => {
  const [isCompose ,setIsCompose]= useState(false)
  const [isInbox ,setIsInbox]= useState(false)
  const [isImportant ,setIsImportant]= useState(false)

  const handleChange = (value)=>{
    if(value === "compose"){
      setIsCompose(true)
      setIsInbox(false)
      setIsImportant(false)
    }
    if(value === "inbox"){
      setIsCompose(false)
      setIsInbox(true)
      setIsImportant(false)
    }
    if(value === "important"){
      setIsCompose(false)
      setIsInbox(false)
      setIsImportant(true)
    }
  }
  return (
    <div className={styles.main}>
      <div className={styles.slider}>
        <span>toggle</span>
        <Button variant="primary" className="p-3" onClick={()=>{handleChange("compose")}} >
          Compose
        </Button>
        <Button variant="light"  onClick={()=>{handleChange("inbox")}} >Inbox</Button>
        <Button variant="light">Send</Button>
        <Button variant="light"  onClick={()=>{handleChange("important")}} >Important</Button>
      </div>
      <div className={styles.content}>
        <header>
          <Header />
        </header>
        <div>
          {isInbox && <Inbox />}
          {isCompose && <ComposeEmail/>}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
