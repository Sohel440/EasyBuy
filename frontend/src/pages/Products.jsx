import { useEffect, useState } from "react";
import "../pageStyles/Products.css";
import PageTitle from "../components/PageTitle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useDispatch, useSelector } from "react-redux";
import Product from "../components/Product";
import Loader from "../components/Loader";
import { removeErrors } from "../features/products/product.slice";
import { getProduct } from "../features/products/productAsyncThunk";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import NoProduct from "../components/NoProduct";
import Pagination from "../components/Pagination";

const Products = () => {
  const { loading, products, error ,resultPerPage ,totalPages ,productCount} = useSelector((state) => state.product);
  const categories =["laptop", "mobile","tv","fruits","glass"];

  const dispatch = useDispatch();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const keyword = searchParams.get("keyword");
  const category = searchParams.get("category");
  const pageFromUrl = parseInt(searchParams.get("page"), 10) ||  1;
  const [currentPage , setCurrentPage] = useState(pageFromUrl);
  const navigate = useNavigate();


  console.log(keyword);

  useEffect(() => {
    dispatch(getProduct({ keyword  , page:currentPage,category}));
  }, [keyword , currentPage,category]);
  useEffect(() => {
    if (error) {
      toast.error(error.message, { position: "top-center", autoClose: 3000 });
      dispatch(removeErrors());
    }
  }, [error, dispatch]);

  if (loading) {
    return (
      <>
        <Navbar />
        <Loader />
        <Footer />
      </>
    );
  }

  const handlePageChange =(page)=>{
    if(page != currentPage){
      setCurrentPage(page);
      const newSearchParam = new URLSearchParams(location.search);
      if(page === 1){
       newSearchParam.delete('page');
      }else{
        newSearchParam.set('page',page);
      }
      navigate(`?${newSearchParam.toString()}`)
    }
  }
  const handleCategoryFunction = (item)=>{
    const newSearchParams = new URLSearchParams(location.search);
    newSearchParams.set("category", item); // ✅ corrected spelling
    newSearchParams.delete("page");
    navigate(`?${newSearchParams.toString()}`);


  }
  return (
    <>
      <PageTitle title={"All products"} />
      <Navbar />

      <div className="products-layout">
        <div className="filter-section">
          <h3 className="filter-heading">CATEGORIES</h3>

          {/* Render */}
          <ul>
            {
              categories.map((item)=>{
               return (<li onClick={()=> handleCategoryFunction(item)} >{item}</li>)
              })
            }
          </ul>
        </div>
        <div className="products-section">
          {products.length > 0 ? (
            <div className="products-product-container">
              {products.map((product) => (
                <Product key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <NoProduct keyword={keyword}/>
          )}
        <Pagination
        currentPage={currentPage}
        onPageChance={ handlePageChange}

        />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Products;
