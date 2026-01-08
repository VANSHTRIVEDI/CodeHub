import React, { useState } from 'react'
import './HomePage.css'
import toast from 'react-hot-toast';
import logo from "../assets/react.svg";
import { Navigate, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from "uuid";
const HomePage = () => {

const [roomId,setRoomId]=useState();
const [userName,setUserName]=useState();
const navigate = useNavigate();


  const handleNewRoom=()=>{
       const roomId = uuidv4();
      navigator.clipboard.writeText(roomId);
      toast.success("Room created & copied to clipboard!");
       setRoomId(roomId);
  }

    const handleJoin=()=>{
      if(!roomId || !userName)
        {
          toast.error("Enter Valid Room Id and Ussername")
          return;
        }
      
        console.log(roomId+" "+userName)
        navigate(`/editor/${roomId}`,
         {
          state:{
            userName,
          }
         }
        );
    }

  
  return (
    <div className='body'>
        <div>
        </div>
     
        <div className='card-container'>
          
         <img src={logo} className="logo" />
         
           
          <div className='input-group'>
             <h4 className='text'>Enter Invitation Room Id</h4>
           <input className='input-field' type='text' value={roomId} onChange={(e)=>{setRoomId(e.target.value)}} placeholder='ROOM ID'></input>
           <input className='input-field' type='text' onChange={(e)=>{setUserName(e.target.value)}} placeholder='USERNAME'></input>

          <div className="button-wrapper">
            <button className="button"  onClick={()=>handleJoin()}>Join</button>
            </div>


          </div>
          

          <span className='text'>Create one ? <span className='newSpan' onClick={()=>handleNewRoom()} >new room</span> </span>

        </div>

        <h4 className='text'>
          Build with love by <span style={{ color: "green" }}>VAOM</span>  
        </h4>
    
    
    </div>
  
  )
}

export default HomePage
