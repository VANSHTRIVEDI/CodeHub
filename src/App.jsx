import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import './App.css'
import { Toaster } from 'react-hot-toast';
import HomePage from './pages/HomePage'
import EditorPage from './pages/EditorPage'

function App() {

  return (
    <>

       <Toaster position="top-right" />
       <BrowserRouter>
        
        <Routes>
            
            <Route path='/' element={<HomePage/>}></Route>
            <Route path='/editor/:groupId' element={<EditorPage/>}></Route>

        </Routes>
      
       
       </BrowserRouter>
    </>
  )
}

export default App
