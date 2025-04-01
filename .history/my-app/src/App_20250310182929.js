import React, { useState } from 'react'
import imf from './imglar/cars.jpg'

const [plus,setplus]=useState(0)



export default function App() {
    return(
        <div className='darkglass'>
            <button className='btn1'>+</button>
                <img src={imf} style={{fontSize:'20px'}}></img>
            <button className='btn2'>+</button>

            <div className='dark'></div>

            <div className='flex'>
            <button onClick={()=>{setplus(plus+1)}}><i class='bx bx-zoom-in'></i></button>
            <button><i class='bx bx-zoom-out' ></i></button>
            </div>
        </div>
    )
}
