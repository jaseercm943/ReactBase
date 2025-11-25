import React, { Component } from 'react'

export default class Car extends Component {
    
    constructor(){
        super()//TO INITIALIZE Component class CONSTRUCTOR

       
        
         this.state={// JS OBJECT FOR CHANGING STATE OF VARIABLE
            carName:'Polo GT',
            budget:99
            
        }
    }
    
    getData=(data)=>{
        this.setState({carName:data})
    }
       
  
  render() 
  {
    return (
      <>
     <div style={{backgroundColor:'black',marginTop:50,width:500,marginLeft:600,paddingTop:20}}>
      <h5 className='text-light text-decoration-underline'>Car(classComponent) component</h5>
        <div>
        
         <input onChange={(e)=>this.getData(e.target.value)}  type="text" />
 
       </div>

      <div className='text-warning fs-5 fw-bold'>

         Car name :{this.state.carName}
   
      </div>
    </div>
        
    
     </>
     
      

      
    )
  }
}

