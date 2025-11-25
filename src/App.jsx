import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Employee from './components/Employee'
import Comp from './components/Comp'
import Car from './components/Car'

function App() {
const [userName,setName]=useState('')//useState returns an array {state , state update function}
// [userName,setName] used destructuring 
const [count,setCount]=useState(0)//setCount updates the count state --> {here as count+1}
useEffect(() =>{
  setTimeout(()=>{
    setCount(count+1)///////count gives latest value of count(or we can use ( "count=>count+1" )only)///////////////////////////////////
  },1000)///////////////////count varies its value in each second as count+1-->{count++ & count-- doesn't work}////////////////////

},[])
  

const empname='Jaseer'
const h1style={color:'green'}

  return (
    <>
    <div className='ms-5'>
    <h1 style={h1style}>hello</h1>
      <h3>Employee Name:{empname}</h3>
        <input className='p-2' type="text" onChange={(e)=>setName(e.target.value)}/>
        <div>
            <h3>username:{userName}</h3>
        </div>
        <div>
        <h2 style={{color:'green'}}>Count: <span style={{color:'red'}}>{count}</span></h2>
        {/* count(state) displays here as counting from its initial value 0 */}
        </div>
       
      <Employee data={empname} check='employee status'/>
      <Comp/>
      <Car/>
      
      
     
     
    </div>
     
    </>
  )
}

export default App
