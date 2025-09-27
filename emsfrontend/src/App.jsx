import { useState } from 'react'

import Hello from './Hello'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent'
function App() {
  

  return (
    <>
    <BrowserRouter>

    <Navbar/>

    <Routes>
      
      <Route path='/' element={<ListEmployeeComponent/>}></Route>
      <Route path='/employee' element={<ListEmployeeComponent/>}></Route>
      <Route path='/add-employee' element={<EmployeeComponent/>}></Route>
      <Route path='/edit-employee/:id' element={<EmployeeComponent/>}></Route>

    </Routes>

    <Footer/>

    </BrowserRouter>
    
    </>
  )
}

export default App
