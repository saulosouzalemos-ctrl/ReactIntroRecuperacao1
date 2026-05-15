import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './components/Pages/Home'
import './App.css'
import Locaisdomundo from './components/Pages/Locaisdomundo'

function App() {
  

  return (
    <>
    <Header/>
    <Routes>  
      <Route path='/' element={<Home/>} />
      <Route path='/Operacao' element={<Operacao/>} />
      <Route path='/Locaisdoundo' element={<Locaisdomundo/>} />
      </Routes>
      <Footer/> 
    </>
  )
}

export default App
