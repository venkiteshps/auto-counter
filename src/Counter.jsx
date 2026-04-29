import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'

function Counter() {
     const[number,setnumber]=useState(0)
       const [isRunning, setIsrunning] = useState(true)

    useEffect(() => {
        let timer;
        if (isRunning) {
            timer = setInterval(() => {
                setnumber((value) => value + 1)
            }, 1000)
        }
        
        return()=> clearInterval(timer)
      
  },[isRunning])

  return (
    <div>
      <div>
    <div style={{marginTop:"200px"}}>
      <div className='text-center'>
        
        <h1 className='fw-bolder'>{number}</h1>
        
      </div>

    </div>
      <div className='text-center '>
        <Button  className='m-2' onClick={()=>setIsrunning(!isRunning)} variant="danger">{isRunning?"Pause":"Start"}</Button>
        <Button  className='m-2' onClick={()=>setnumber(0)}  variant="warning">Reset</Button>
      </div>
   </div>
    </div>
  )
}

export default Counter
