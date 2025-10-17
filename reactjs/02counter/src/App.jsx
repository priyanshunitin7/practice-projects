import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter,setCounter]= useState(0)
  //let counter = 15
  const addValue = () => {
    console.log("clicked",counter);
    
    //counter = counter + 1
    setCounter(counter + 1)
  }

  const removeValue = () => {
    console.log("clicked");

    setCounter(counter - 1)
  }

  const multiplyValue = () => {
    console.log("clicked",counter)

    setCounter(counter * 2)
  }

  return (
    <>
      <h1>Just had a fight with Baby</h1>
      <h2>Counter value: {counter}</h2>

      <button 
      onClick={addValue}
      >Add value</button>

      <h2>ab sab sahi hoga</h2>
      <br />
      <button
      onClick={removeValue}
      >Remove value</button>
      <h2>now you will see it </h2>

      <button
      onClick={multiplyValue}
      >Multiply Value</button>

    </>
  )
}

export default App
