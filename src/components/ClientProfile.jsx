import React from 'react'
import Avatar from 'react-avatar';
import './ClientProfile.css'
const ClientProfile=({userName})=>{
    return (
        <div className='clients'>
         <Avatar name={userName} size={50} round="14px"/>
         <span className='userName'>{userName}</span>
        </div>
    )
}

export default ClientProfile;
