import React from 'react'
import'../componentStyles/NoProducts.css'
const NoProduct = ({keyword}) => {
  return (
    <div className='no-products-content '>
      <div className='no-products-icon'>⚠️</div>
      <h3 className='no-products-title'>No products Found</h3>
      <p className='no-products-message'>
        {keyword? `We could not fund any products matching ${keyword}. Try using Different keywords or browse our complete catalog`: 'No Products Found'}
      </p>
    </div>
  )
}

export default NoProduct
