import { useEffect, useState } from "react"

const usefetchData=(url)=>{
     const [data,setData]=useState(null)

     useEffect(()=>{
        fetch(url).then(res=>{
            res.json().then(result=>
            {   
                
                setData(result)
                console.log(result);
            }
              
            
         )})
     },[])

     return data
}
export default usefetchData