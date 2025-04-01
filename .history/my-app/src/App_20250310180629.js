import React from 'react'
import imf from './imglar/cars.jpg'


export default function App() {
    return(
        <div className='darkglass'>
                <img src={imf}></img>
            <button className=''>+</button>

            <div className='dark'>
            </div>
            <button className=''>+</button>
            <button className=''>-</button>
        </div>
    )
}
