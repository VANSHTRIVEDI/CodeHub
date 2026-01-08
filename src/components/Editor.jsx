import { useEffect, useRef } from "react";
import * as CodeMirror from "codemirror";
import './Editor.css'
import "codemirror/lib/codemirror.css";
import "codemirror/theme/dracula.css";

import "codemirror/mode/javascript/javascript";
import "codemirror/addon/edit/closetag";
import "codemirror/addon/edit/closebrackets";
import "codemirror/mode/xml/xml";
import "codemirror/mode/jsx/jsx";

import ACTIONS from "../../Action";

const Editor = ({socketRef,groupId,onCodeChange}) => {
 const editorRef=useRef(null);
  useEffect(() => {
   async function init() {

    editorRef.current= CodeMirror.fromTextArea(
      document.getElementById("realtimeEditor"),
      {
        mode: "jsx",
        theme: "dracula",
        autoCloseTags: true,
        autoCloseBrackets: true,
        lineNumbers: true,
      }
    );

      editorRef.current.on('change', (instance, changes) => {
      console.log('changes', changes);

      const { origin } = changes;

      const code = instance.getValue();
      onCodeChange(code);

      if (origin !== 'setValue') {
      socketRef.current.emit(ACTIONS.CODE_CHANGE,{
       groupId,
        code,
      })
        
      }
      console.log(code);


    });

   }
   
   init();
  }, []);

  useEffect(() => {
  if (socketRef.current) {
    socketRef.current.on(ACTIONS.CODE_CHANGE, ({ code }) => {
      if (code !== null) {
        editorRef.current.setValue(code);
      }
    });
  }
}, [socketRef.current]);



  return <textarea id="realtimeEditor" ></textarea>
 
};

export default Editor;
