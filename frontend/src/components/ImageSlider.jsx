import React, { useEffect, useState } from 'react'
import '../componentStyles/ImageSlider.css';

const images=[
  "./images/1.png",
  "./images/2.jpg",
  "./images/3.jpg",
  "./images/4.jpg",
  "./images/5.jpg"
]
const ImageSlider = () => {
  const [currIndex , setCurrIndex] =useState(0);
  useEffect(()=>{
    const interval = setInterval(()=>{
      setCurrIndex((prev)=>(prev+1) % images.length);
    },5000);

    return ()=> clearInterval(interval);

  },[])
  return (
    <div className="image-slider-container">
      <div
        className="slider-images"
        style={{ transform: `translateX(-${currIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div key={index} className="slider-item">
            <img src={image} alt={`Slide ${index + 1}`} />
          </div>
        ))}
      </div>
      <div className="slider-dots">
         {
           images.map((_,index)=>(
            <span key={index} onClick={()=> setCurrIndex(index)} className={`dot ${index === currIndex ? 'active':""}`}>
            </span>
           ))
         }
      </div>

    </div>
  );
}

export default ImageSlider
