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

const ComposeEmail = () => {
  const [editorState, setEditorState] = useState(() =>
    EditorState.createEmpty()
  );

  return (
    <div className={styles.main}>
      <div></div>
      <InputGroup className="mb-3">
        <InputGroup.Text id="basic-addon2">To</InputGroup.Text>
        <Form.Control
          placeholder="@ Recipient's Username"
          aria-label="Username"
          aria-describedby="basic-addon1"
        />
      </InputGroup>

      <InputGroup className="mb-3">
        <Form.Control
          placeholder="Subject"
          aria-label="Recipient's username"
          aria-describedby="basic-addon2"
        />
      </InputGroup>

      <Editor
        editorState={editorState}
        toolbarClassName={styles.wrapperClassName}
        wrapperClassName={styles.wrapperClassName}
        editorClassName={styles.editorClassName}
        onEditorStateChange={setEditorState}
      />
    <div className={styles.btn}>
      <Button variant="outline-dark">Send</Button>
    </div>
      
    </div>
  );
};

export default ComposeEmail;
