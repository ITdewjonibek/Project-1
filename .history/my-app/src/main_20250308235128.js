import React from 'react';
import Image from './image.png'; // Bir qadam orqaga chiqib, img papkasidan rasmni import qilish

export default function Main() {
  return (
    <div className='main'>
      <img src={Image} alt="Description" />
    </div>
  );
}
