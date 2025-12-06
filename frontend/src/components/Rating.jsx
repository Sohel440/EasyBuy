import React, { useState } from 'react'
import '../componentStyles/Rating.css';
  
const Rating = ({value,onRatingChange , disabled}) => {

  const [hoveredRating , setHoveredRating] = useState(0);
  const [selectedRating , setSelectedRating] = useState(value||0);

  // handle start hover 
  const handleMouseEnter = (rating)=>{
    if(!disabled){
      setHoveredRating(rating);

    }
  }
  // Mouse leave
  const handleMouseLeave =()=>{
    if(!disabled){
      setHoveredRating(0);
    }
  }

  // handle click 
  const handleClick = (rating)=>{
      if(!disabled){
         setSelectedRating(rating);
         if(onRatingChange){
           onRatingChange(rating);
         }
      }
  }

  /// function to generate  star
  const generateStars = ()=>{
    const stars  = [];
    for(let i = 1 ;  i <= 5 ; i++){
      const isFilled = i <=(hoveredRating|| selectedRating)
      stars.push(
        <span key={i}
        onMouseEnter={()=> handleMouseEnter(i)}
        onMouseLeave={handleMouseLeave}
        onClick={()=> handleClick(i)}
        style={{pointerEvents:disabled?'none':"auto"}}
         className={`star ${isFilled?"filled":"empty"}`}>★</span>
      )
    }
    return stars
  }
  return (
    <div className='rating'>
     {generateStars()}
    </div>
  )
}

export default Rating
