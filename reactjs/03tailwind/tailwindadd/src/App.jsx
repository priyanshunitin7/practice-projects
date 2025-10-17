import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const addValue = () => {
    console.log("clicked",count);
    
    //counter = counter + 1
    setCount(count + 1)
  }

  return (
    <>
      
      
      
        <h1>aa jaiye swaagat hai aapka</h1>
        <h2>Counter value: {count}</h2>
        <button
        onClick = {addValue}
        >Add</button>
      
     
    </>
  )
}

export default App
