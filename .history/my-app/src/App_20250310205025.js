import React, { useState } from 'react'
import imf from './imglar/cars.png'




export default function App() {
const [plus,setplus]=useState(0)

const [rotation, setRotation] = useState({ x: 20, y: 30 });

const rotateCube = (axis, value) => {
  setRotation((prev) => ({ ...prev, [axis]: prev[axis] + value }));
};

    return(
        
        <div className='darkglass'>
            <button onClick={() => rotateCube("x", 10+rotation)} className='btn1'><i class='bx bx-left-arrow' ></i></button>
            <div className='img' style={{ transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`}}>
            <img src={imf} style={{width:530+plus,height:300+plus}}></img>
            </div>
               
            <button className='btn2'><i class='bx bx-right-arrow' ></i></button>

            <div className='dark'></div>

            <div className='flex'>
            <button onClick={()=>setplus(plus+50)}><i class='bx bx-zoom-in'></i></button>
            <button onClick={()=>setplus(plus-50)}><i class='bx bx-zoom-out' ></i></button>
            </div>
        </div>
    )
}
