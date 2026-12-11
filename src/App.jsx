import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ControlledForm from './components/ControlledForm'
import SearchBar from './components/SearchBar'

function App() {
  const [count, setCount] = useState(0)
  

  return (
    <>
    
     {/*<ControlledForm/>*/}
     <SearchBar/>
    </>
  )
}

export default App
