import { useState ,useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  let [Counter,setCounter]= useState(15)
  //let counter=15
  const addValue=()=>{
    Counter=Counter+1;
    setCounter(Counter);
    console.log("clicked",counter);
  }

    const removeValue=()=>{
      setCounter(Counter-1);
    }
  
  return (
    <>
       <h1>Chai aur react</h1>
       <h2>Counter Value: {Counter}</h2>
       <button
       onClick={addValue}
       >Add value {Counter}</button>
       <br/>
       <button
       onClick={removeValue}>Remove value{Counter}</button>
    </>
  )
}

export default App
