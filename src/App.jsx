// import { useState } from 'react'

import { Outlet } from 'react-router'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'

function App() {

  return (
    <>
      <Navbar></Navbar>
      <main className='max-w-7xl mx-auto'>
        <Outlet>
          {/* <Home></Home> */}
        </Outlet>
      </main>
    </>
  )
}

export default App


