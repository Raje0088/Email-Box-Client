import React, { useState } from "react";
import styles from "./ComposeEmail.module.css";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import DraftEditor from "./DraftEditor";
import { Editor } from "react-draft-wysiwyg";
import { EditorState, convertFromRaw, convertToRaw } from "draft-js";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import draftToHtml from "draftjs-to-html";
import axios from 'axios';

const ComposeEmail = () => {
  const [editorState, setEditorState] = useState(() =>
    EditorState.createEmpty()
  );
  const [emailTo, setEmailTo] = useState("");
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");

  const handleSendEmail = async () => {
    try {
      const result = await axios.post(
        `http://localhost:3000/user/send-mail`,
        {
          emailTo: emailTo,
          subject: subject,
          text: text,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Email Send Successfully", result);
      setEmailTo("")
      setSubject("")
      setText("")
    } catch (err) {
      console.log("internal error", err);
    }
  };

  const handleEditorChange = (state)=>{
    setEditorState(state);
    const html = draftToHtml(convertToRaw(state.getCurrentContent()));
    setText(html)
  }
  return (
    <div className={styles.main}>
      <div></div>
      <InputGroup className="mb-3">
        <InputGroup.Text id="basic-addon2">To</InputGroup.Text>
        <Form.Control
          placeholder="@ Recipient's Username"
          aria-label="Username"
          aria-describedby="basic-addon1"
          value={emailTo}
          onChange={(e) => {
            setEmailTo(e.target.value);
          }}
        />
      </InputGroup>

      <InputGroup className="mb-3">
        <Form.Control
          placeholder="Subject"
          aria-label="Recipient's username"
          aria-describedby="basic-addon2"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
          }}
        />
      </InputGroup>

      <Editor
        editorState={editorState}
        onEditorStateChange={handleEditorChange}
        toolbarClassName={styles.wrapperClassName}
        wrapperClassName={styles.wrapperClassName}
        editorClassName={styles.editorClassName}
      />
      <div className={styles.btn}>
        <Button variant="outline-dark" onClick={()=>{handleSendEmail()}}>Send</Button>
      </div>
    </div>
  );
};

export default ComposeEmail;
