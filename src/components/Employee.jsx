import mystyle from '../style.module.css'
function Employee({data,check}){
    const h3style={color:'violet'}
    return(
        <>
        <div className={mystyle.emp}>
        <h1>employee component</h1>
        {
            data ?<h3>employee Name "from App":{data}</h3>:
            <div className='text-danger'>Nothing to display</div>
        }
        <h3 className={mystyle.group} style={h3style}>employee status "from App":{check}</h3>
        </div>
       
        </>
    )
}
export default Employee
