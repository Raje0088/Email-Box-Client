import React, { useState, useEffect } from "react";
import styles from "./Dashboard.module.css";
import Button from "react-bootstrap/Button";
import Header from "./Header";
import ComposeEmail from "../components/ComposeEmail";
import Inbox from "../components/Inbox";
import axios from "axios";
import {
  inboxActions,
  TotalEmailActions,
  TotalImpActions,
} from "../store/Redux";
import { useSelector, useDispatch } from "react-redux";
import OpenEmail from "../components/OpenEmail";

const Dashboard = () => {
  const dispatch = useDispatch();
  const [isCompose, setIsCompose] = useState(false);
  const [isInbox, setIsInbox] = useState(false);
  const [isImportant, setIsImportant] = useState(false);
  const [type, setType] = useState("");
  const totalUnreadEmail = useSelector(
    (state) => state.TotalEmailCount.totalUnreadEmail
  );
  const totalImpEmail = useSelector(
    (state) => state.TotalImpCount.totalImpEmail
  );
  const OpenEmailToggle = useSelector(
    (state) => state.inboxToggler.inboxToggle
  );
  console.log("toggle", OpenEmailToggle);

  useEffect(() => {
    fetchEmail();
  }, []);

  useEffect(() => {
    setIsInbox(!OpenEmailToggle);
    setIsImportant(!OpenEmailToggle);
  }, [OpenEmailToggle]);

  const fetchEmail = async () => {
    try {
      const result = await axios.get("http://localhost:3000/user/get-email");
      dispatch(TotalEmailActions.displayTotalEmail(result.data.totalUnread));
      dispatch(TotalImpActions.displayImpCount(result.data.totalBoomark));
    } catch (err) {
      console.log("internal error", err);
    }
  };

  const handleChange = (value) => {
    if (value === "compose") {
      setIsCompose(true);
      setIsInbox(false);
      setIsImportant(false);

    }
    if (value === "inbox") {
      setIsCompose(false);
      setIsInbox(true);
      setIsImportant(false);
      setType("inbox")
    }
    if (value === "important") {
      setIsCompose(false);
      setIsInbox(false);
      setIsImportant(true);
      setType("important")
    }
    dispatch(inboxActions.TogglerFun(false));
  };
  return (
    <div className={styles.main}>
      <div className={styles.slider}>
        <span>toggle</span>
        <Button
          variant="primary"
          className="p-3"
          onClick={() => {
            handleChange("compose");
          }}
        >
          Compose
        </Button>
        <Button
          variant="light"
          onClick={() => {
            handleChange("inbox");
          }}
        >
          Inbox {totalUnreadEmail > 0 && <sup>{totalUnreadEmail}</sup>}
        </Button>
        <Button variant="light">Send</Button>
        <Button
          variant="light"
          onClick={() => {
            handleChange("important");
          }}
        >
          Important {totalImpEmail > 0 && <sup>{totalImpEmail}</sup>}
        </Button>
      </div>
      <div className={styles.content}>
        <header>
          <Header />
        </header>
        <div>
          {(isInbox || isImportant ) && <Inbox type={type} />}
          {isCompose && <ComposeEmail />}
          {OpenEmailToggle && <OpenEmail />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
