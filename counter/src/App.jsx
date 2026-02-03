import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  // let counter = 5;

  let [counter,setCounter] = useState(15);

  const addValue = ()=>{
    // console.log("Button clicked",Math.random());
    // console.log("Button Clicked",counter);
    counter = counter+1;
    setCounter(counter);

  } 

  const removeValue = ()=>{
    setCounter(counter-1);
  }

  return (
    <>
      <h1>First Project</h1>
      <h2>Counter Value: {counter}</h2>

      <button
        onClick={addValue}
      >Add value</button>
      <br />
      <button
        onClick={removeValue}
      >Remove Value</button>
    </>
  )
}

export default App
