import React from 'react'
import '../componentStyles/Pagination.css';
import { useSelector } from 'react-redux';

const Pagination = ({
  currentPage,
  onPageChance,
  activeClass = "active",
  nextPageText = "Next",
  prevPageText = "Prev",
  firstPageText = "First",
  lastPageText = "Last",
}) => {
  const { totalPages, products } = useSelector((state) => state.product);
  if (products.length === 0 || totalPages <= 1) {
    return null;
  }
  // page number
  const getPageNumber = () => {
    const pageNumber = [];
    const pageWindow = 2;
    for (
      let i = Math.max(1, currentPage - pageWindow);
      i <= Math.min(totalPages, currentPage + pageWindow);
      i++
    ) {
      pageNumber.push(i);
    }
    return pageNumber;
  };
  return (
    <div className="pagination">
      {currentPage > 1 && (
        <>
          <button className="pagination-btn" onClick={() => onPageChance(1)}>
            {firstPageText}
          </button>
          <button
            className="pagination-btn"
            onClick={() => onPageChance(currentPage - 1)}
          >
            {prevPageText}
          </button>
        </>
      )}
      {/* display number */}
      {getPageNumber().map((number) => (
        <button
          className={`pagination-btn ${
            currentPage === number ? activeClass : ""
          }`}
          onClick={() => onPageChance(number)}
          key={number}
        >
          {number}
        </button>
      ))}
      {currentPage < totalPages && (
        <>
          <button
            className="pagination-btn"
            onClick={() => onPageChance(currentPage + 1)}
          >
            {nextPageText}
          </button>
          <button
            className="pagination-btn"
            onClick={() => onPageChance(totalPages)}
          >
            {lastPageText}
          </button>
        </>
      )}
    </div>
  );
};

export default Pagination
