import React, { useEffect, useRef, useState } from 'react'
import './EditorPage.css'
import { useLocation, useParams } from 'react-router-dom'
import logo from "../assets/react.svg";
import toast from 'react-hot-toast';
import { Navigate, useNavigate } from 'react-router-dom';
import ClientProfile from '../components/clientProfile';
import Editor from '../components/Editor';
import { initSocket } from '../socket';
import ACTIONS from '../../Action';


const EditorPage = () => {
    const socketRef = useRef(null);
    const codeRef=useRef(null);
    
    const {groupId}=useParams();
    const location=useLocation();
    const navigate = useNavigate();
    const [clients,setClients]=useState([]);

  if(!location.state)
  {
    navigate("/", { replace: true });
  }

  useEffect(() => {
  const init = async () =>
  {
    socketRef.current = initSocket();
    socketRef.current.on('connect_error', (err) => handleErrors(err));
    socketRef.current.on('connect_failed', (err) => handleErrors(err));

    function handleErrors(e) {
        console.log('socket error', e);
        toast.error('Socket connection failed, try again later.');
        navigate("/", { replace: true });
    }
    socketRef.current.emit(ACTIONS.JOIN,{groupId,userName: location.state?.userName});


    //Listening 
      socketRef.current.on
      (
        ACTIONS.JOINED,
        ({ clients, userName, socketId }) =>
          {
            if (userName !== location.state?.userName) {
                toast.success(`${userName} joined the room.`);
                console.log(`${userName} joined`);
            }
            //console.log(clients+"hehehe");
            setClients(clients);
            socketRef.current.emit(ACTIONS.SYNC_CODE,{
              code: codeRef.current,
              socketId,
            });
          }
      );

      // Listening for disconnected
      socketRef.current.on
        (
          ACTIONS.DISCONNECTED,
            ({ socketId, username }) =>
              {
                toast.success(`${username} left the room.`);
                  setClients((prev) => {
                      return prev.filter(
                          (client) => client.socketId !== socketId
                      );
                  });
              }
      );
    };

  init();

  return () => {
    socketRef.current.disconnect();
    socketRef.current.off(ACTIONS.JOINED);
    socketRef.current.off(ACTIONS.DISCONNECTED);
};
}, []);

     const handleCopyButton=()=>{
      navigator.clipboard.writeText(groupId);
      toast.success("Room created & copied to clipboard!");
     }


     const handleLeaveButton=()=>{
        navigate("/", { replace: true });
     }

  return (
    <div className="body-container">
      <div className="nav-container">
            <img className="image-container" src={logo} alt="React Logo" />
              <h1 className='text'>Connected</h1>
            <div className='connections'>
             
              {
                clients.map((client)=><ClientProfile key={client.socketId} userName={client.userName}/>)
              }
            </div>

            <div className='button-container'>
              <button className='copy-button' onClick={handleCopyButton}>Copy Room Id</button>
              <button className='leave-button' onClick={handleLeaveButton}>Leave</button>
            </div>
      </div>

      <div className="editor-wrapper">
        <Editor socketRef={socketRef} groupId={groupId} 
        onCodeChange={(code)=>
          {codeRef.current=code;

          }}/>
      </div>

    
    </div>
  )
}

export default EditorPage
