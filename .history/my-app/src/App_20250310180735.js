import React from 'react'
import imf from './imglar/cars.jpg'


export default function App() {
    return(
        <div className='darkglass'>
            <button className=''>+</button>
                <img src={imf}></img>
            <button className=''>+</button>

            <div className='dark'></div>

            <div className='flex'>
            <button className=''>+</button>
            <button className=''>-</button>
            </div>
        </div>
    )
}
