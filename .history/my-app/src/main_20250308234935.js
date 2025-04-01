import React from 'react';
import image from '../img/image.png'; // Bir qadam orqaga chiqib, img papkasidan rasmni import qilish

export default function Main() {
  return (
    <div className='main'>
      <img src={image} alt="Description" />
    </div>
  );
}
