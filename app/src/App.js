import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Header from './Components/Header'
import {Container} from 'react-bootstrap'
import Home from './Components/Home'
import Footer from './Components/Footer'
import SignupScreen from './Components/Screen/SignupScreen'
import LoginScreen from './Components/Screen/LoginScreen'
import Productdetails from './Components/Screen/Productdetails'


export default function App() {
  return (
  <>
    <BrowserRouter>
     <Header/>
     <main>
      <Container>
        <Routes>
          <Route path='/' element={<Home/>}/>
          </Routes>
        <Routes>
          <Route path='/product/:id' element={<Productdetails/>}/>
          </Routes>
        <Routes>
          <Route path='/signup' element={<SignupScreen/>}/>
          </Routes>
        <Routes>
          <Route path='/login' element={<LoginScreen/>}/>
          </Routes>
      </Container>
      </main>
      <Footer/>
    </BrowserRouter>
  
  </>
  )
}
