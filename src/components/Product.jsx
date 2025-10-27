import React, { useState } from 'react';
import './Product.css'; 

export default function Product({img, title, price, oldPrice}) {


    return(
        <>
        <div className='product_Item'>
        <img src={img} style={{ width: "100%", height:"300px", objectFit:"cover"}} />
        <span className='product_title'>{title}</span>
       <div>
        {oldPrice && <span className='product_oldPrice'>{oldPrice}</span>}
        <span className='product_price'>    {price} eur</span>
      </div>
        </div>
        
        
        
        </>
    );
    
}