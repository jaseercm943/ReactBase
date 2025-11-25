import React from 'react'
import User from './User'
import mystyle from '../style.module.css'

function Comp() {
const Temp=33
const Name='jaseer'
  return (
    <>
    <div className={mystyle.comp} >
        <h1 className='text-danger'>comp</h1>
        <h3 className={mystyle.group}>JASEER</h3>
      
    </div>
    <div style={{backgroundColor:'black',paddingRight:70}}>
        <h4 style={{marginLeft:80, color:'white',textDecoration:'underline'}}>component User </h4>
        <User data={Temp} name={Name}/>
    </div>
    </>
    
  )
}

export default Comp
