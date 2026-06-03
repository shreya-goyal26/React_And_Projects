import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Chai from './chai.jsx'
import React from 'react';
import {jsx as _jsx} from "react/"

function Myapp() {
  

  return (
    <h1> Hello World!</h1>
  )
}

// const reactElement ={
//     type: 'a',
//     props : {
//         href: 'https://google.com',
//         target:'_blank'
//     },
//     children:'Click me to visit google'
    
// }

const anotherElement=(
  <a href="https://ggogle.com" target='_blank'>Visit Google</a>
)

const anotheruser="chai aur code"
const reactElement=React.createElement(
    'a',
    {href:'https://google.com',target:'_blank'},
    'click me to visit Google',
    anotheruser
)
createRoot(document.getElementById('root')).render(
  reactElement

)
