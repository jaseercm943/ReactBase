import usefetchData from "../hook/api"
import thstyle from '../style.module.css'
function User({data,name})
{
    const userData=usefetchData('https://jsonplaceholder.typicode.com/users')
    console.log(userData);
    
    const showdata=(msg)=>{
        alert(msg)
        // console.log(msg);
        
    }
   const displayData=(msg)=>{
        alert(msg)
        // console.log(msg);
        
   }
   const hstyle={marginLeft:100}
   const tableDesign={border:'red 1px solid'}
    return(
     <>
     <div style={hstyle}>
     <div className="" >
            <h3 className='text-warning ' >Temparature:{data}</h3>
            <h3 className="text-primary">My Name :{name}</h3>
            <input onChange={(event)=>displayData(event.target.value)} type="text" />
         </div>
         <div>
           <button onClick={()=>showdata('Button Clicked')} className="btn btn-dark mt-2">Click here</button>
         </div>
         
     </div>
     <div style={{padding:30}}>
     <table className="border border-2 w-100 border-danger ms-4 border"  style={tableDesign}>
                <thead > 
                   <tr className='' >
                     <th className="fs-4 fw-bold text-primary" style={thstyle}>Username</th>
                     <th className="fs-4 fw-bold text-primary" style={thstyle}>Email</th>
                     <th className="fs-4 fw-bold text-primary" style={thstyle}>Phone-Number</th>
                   </tr>
                    
                </thead>
                <tbody >
                 {
                    userData&&
                    userData.map(item=>(
                     <tr key={item.id} className=' text-warning fw-bold'>

                      <td className="p-2" style={tableDesign}>{item.username}</td>
                      <td style={tableDesign}>{item.email}</td>
                      <td style={tableDesign}>{item.phone}</td>

                    </tr>
                    ))
                 }
                   
                </tbody>
                
            </table>
         
     </div>
            
        
     </>
       
        
        
    )
}
export default User