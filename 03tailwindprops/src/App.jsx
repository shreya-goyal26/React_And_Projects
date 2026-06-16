import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from "react";
import Card from './component/Card'

function App() {
  let myObj={
    username:"Shreya",
    age:21
  }

  let newArray=[1,2,3]

  return (
    <>
    <h1 className='bg-green-400 text-black p-4 rounded-xl mb-4'>
      TAILWIND HELLO
     </h1>
     <Card username="Shreya" btnText="Click me"/>
     <Card username="Goyal"  btnText="Visit me"/>
    </>
  );
}

export default App;


