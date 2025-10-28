import { useState } from 'react'
import './App.css'
import About from '../components/about.jsx'
import Info from '../components/info.jsx'
import Interests from '../components/interests.jsx'
import Footer from '../components/footer.jsx'


function App() {

  return (
    <>
      <div className="card--container">
        <Info />
        <About />
        <Interests />
        <Footer />
      </div>
    </>
  )
}

export default App
