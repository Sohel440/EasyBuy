import React, { useEffect } from "react";
import "../AdminStyles/ProductsList.css";
import PageTitle from "../components/PageTitle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { Delete, Edit } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { fetchAdminProductThunk } from "../features/admin/adminThunk";
import { toast } from "react-toastify";
import { removeErrors } from "../features/admin/admin.slice";
import Loader from "../components/Loader";
const ProductList = () => {
  const { products, loading, error } = useSelector((state) => state.admin);
  console.log(products);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAdminProductThunk());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error, { position: "top-center", autoClose: 3000 });
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  if(!products || products.length === 0){
    return (
      <div className="product-list-container">
        <h1 className="product-list-title">Admin Products</h1>
        <p className="no-admin-products">No Products Found</p>
      </div>
    );
  }
  return (
    <>
      {loading ? (
        <Loader />
      ) :  (
        <>
          <PageTitle title={"All products"} />
          <Navbar />
          <div className="product-list-container">
            <h1 className="product-list-title">All products</h1>
            <table className="product-table">
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Product Image</th>
                  <th>Product Name</th>
                  <th>Price</th>
                  <th>Ratings</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Created At </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item, index) => {
                  return (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      <td>
                        <img
                          src={item.image[0]?.url}
                          alt="Name"
                          className="admin-product-image"
                        />
                      </td>
                      <td>{item.name}</td>
                      <td>{item.price}</td>
                      <td>{item.ratings}</td>
                      <td>{item.category}</td>
                      <td>{item.stock}</td>
                      <td>{new Date(item.createdAt).toLocaleString()}</td>
                      <td>
                        <Link
                          className="action-icon edit-icon"
                          to={`/admin/product/${item._id}`}
                        >
                          <Edit />
                        </Link>
                        <Link
                          className="action-icon delete-icon"
                          to={`/admin/product/${item._id}`}
                        >
                          <Delete />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Footer />
        </>
      )}
    </>
  );
};

export default ProductList;
