import React, { useState } from 'react'
import imf from './imglar/cars.jpg'




export default function App() {
const [plus,setplus]=useState(20)

    return(
        
        <div className='darkglass'>
            <button className='btn1'>+</button>
            <div className='img'>
            <img src={imf} style={{margin:{0px (first) => { second }},width:430+plus,height:200+plus}}></img>
            </div>
               
            <button className='btn2'>+</button>

            <div className='dark'></div>

            <div className='flex'>
            <button onClick={()=>setplus(plus+10)}><i class='bx bx-zoom-in'></i></button>
            <button><i class='bx bx-zoom-out' ></i></button>
            </div>
        </div>
    )
}
