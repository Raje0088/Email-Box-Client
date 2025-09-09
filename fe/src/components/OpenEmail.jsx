import React from "react";
import styles from "./OpenEmail.module.css";
import { useSelector } from "react-redux";

const OpenEmail = () => {
  const emailData = useSelector(
    (state) => state.selectedEmailData.selectedEmailItem
  );
  console.log("emailData", emailData);
  return (
    <div className={styles.main}>
      <div>
        <label htmlFor="">To</label>
        <span>{emailData.emailTo_db}</span>
      </div>
      <div>
        <label htmlFor="">Subject</label>
        <span>{emailData.subject_db}</span>
      </div>
      <div>
        <label htmlFor="">Date & Time</label>
        <span>
          {emailData.updatedAt?.split("T")[0]}{" "}
          {emailData.updatedAt?.split("T")[1]?.split(".")[0]}
        </span>
      </div>
      <div>
        <label htmlFor="">Message</label>
        <span style={{ width: "100%", height: "400px", overflow: "auto" }}>
          {emailData.text_db}
        </span>
      </div>
    </div>
  );
};

export default OpenEmail;
