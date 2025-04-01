import React, { useState } from 'react'
import imf from './imglar/cars.jpg'




export default function App() {
const [plus,setplus]=useState(500)

    return(
        
        <div className='darkglass'>
            <button className='btn1'>+</button>
                
            <button className='btn2'>+</button>

            <div className='dark'>
            <img src={imf} style={{width:plus,height:plus}}></img>
            </div>

            <div className='flex'>
            <button onClick={()=>setplus(plus+10)}><i class='bx bx-zoom-in'></i></button>
            <button><i class='bx bx-zoom-out' ></i></button>
            </div>
        </div>
    )
}
