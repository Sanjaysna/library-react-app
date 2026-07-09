


import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Addbook from './components/Addbook.jsx'
import SearchBook from './components/SearchBook.jsx'
import DelBook from './components/DelBook.jsx'
import ViewBooks from './components/ViewBooks.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes >

        <Route path='/' element={<Addbook />} />
        <Route path='/search' element={<SearchBook/>} />
        <Route path='/delete' element={<DelBook />} />
        <Route path='/view' element={<ViewBooks />} />
        

      </Routes>
      </BrowserRouter>
  
    </>
  )
}

export default App
