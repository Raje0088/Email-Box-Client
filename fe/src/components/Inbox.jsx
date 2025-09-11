import React, { useState, useEffect } from "react";
import styles from "./Inbox.module.css";
import Table from "react-bootstrap/Table";
import { FaRegBookmark } from "react-icons/fa6";
import { AiOutlineDelete } from "react-icons/ai";
import { GoDotFill } from "react-icons/go";
import axios from "axios";
import OpenEmail from "./OpenEmail";
import { useSelector, useDispatch } from "react-redux";
import {
  inboxActions,
  selectedEmailActions,
  TotalEmailActions,
  TotalImpActions,
} from "../store/Redux";

const Inbox = ({ type = "inbox" }) => {
  const [sendAllMail, setSendAllMail] = useState([]);
  const [sendMail, setSendMail] = useState([]);
  const dispatch = useDispatch();
  const emailBy = "rajchincholkar58@gmail.com"

  useEffect(() => {
   const intervalTimer  = setInterval(()=>{
      fetchEmail();
    },2000)
    return ()=>{clearInterval(intervalTimer)}
  }, []);

  useEffect(() => {
    let data;
    if (type === "important") {
      data = sendAllMail.filter((item) => item.important_db === true);
    }else if(type === "send"){
      fetchSendMail()
    } else {
      data = sendAllMail;
    }
    setSendMail(data);
  }, [type]);

  const fetchSendMail = async()=>{
    try{
      const result = await axios.get(`http://localhost:3000/user/mail-sendby/${emailBy}`)
      setSendMail(result.data.result)
    }catch(err){
      console.log("internal error",err)
    }
  }

  const fetchEmail = async () => {
    try {
      const result = await axios.get("http://localhost:3000/user/get-email");
      console.log("email list", result.data);
      let data = result.data.result;
      setSendAllMail(data);
      setSendMail(data);
      dispatch(TotalEmailActions.displayTotalEmail(result.data.totalUnread));
      dispatch(TotalImpActions.displayImpCount(result.data.totalBoomark));
    } catch (err) {
      console.log("internal error", err);
    }
  };

  const handleBookmark = async (id) => {
    try {
      const result = await axios.put(
        `http://localhost:3000/user/bookmark/${id}`
      );
      console.log("bookmark", result.data.result);
      fetchEmail();
    } catch (err) {}
  };
  const handleMarkAsRead = async (id, item) => {
    try {
      const result = await axios.put(
        `http://localhost:3000/user/markasread/${id}`
      );
      console.log("bookmark", result.data.result);
      fetchEmail();

      dispatch(selectedEmailActions.EmailData(item));
      dispatch(inboxActions.TogglerFun(true));
    } catch (err) {}
  };
  const handleMailDelete = async (id) => {
    try {
      const result = await axios.put(`http://localhost:3000/user/delete/${id}`);
      console.log("bookmark", result.data.result);
      fetchEmail();
    } catch (err) {}
  };
  return (
    <div className={styles.main}>
      <nav className={styles.navbar}>
        <select name="" id="">
          <option value="">All</option>
          <option value="">Important</option>
          <option value="">Unread</option>
        </select>
        <select name="" id="">
          <option value="">Newest</option>
          <option value="">Oldest</option>
        </select>
        <div className={styles.paginate}>
          <button>Prev</button>
          <p>1 of 10</p>
          <button>Next</button>
        </div>
      </nav>
      {sendMail?.length > 0 ? (
        <div className={styles.content}>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th></th>
                <th></th>
                <th>Sr No</th>
                <th>Subject</th>
                <th>Send To</th>
                <td>Delete</td>
              </tr>
            </thead>
            <tbody>
              {sendMail.map((item, idx) => (
                <tr key={item._id}>
                  <td>
                    <GoDotFill
                      style={
                        item.markAsRead_db === false
                          ? { color: "blue" }
                          : { opacity: "0" }
                      }
                    />
                  </td>
                  <td>
                    <FaRegBookmark
                      style={
                        item.important_db === true
                          ? { background: "yellow" }
                          : {}
                      }
                      onClick={() => {
                        handleBookmark(item._id);
                      }}
                    />
                  </td>
                  <td
                    onClick={() => {
                      handleMarkAsRead(item._id, item);
                    }}
                  >
                    {idx + 1}
                  </td>
                  <td
                    onClick={() => {
                      handleMarkAsRead(item._id, item);
                    }}
                  >
                    {item.subject_db}
                  </td>
                  <td
                    onClick={() => {
                      handleMarkAsRead(item._id, item);
                    }}
                  >
                    {item.emailTo_db}
                  </td>
                  <td>
                    <AiOutlineDelete
                      className={styles.icondel}
                      onClick={() => {
                        handleMailDelete(item._id);
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      ) : (
        <div className={styles.content}>
          <h2>No Mail Found</h2>
        </div>
      )}
    </div>
  );
};

export default Inbox;
