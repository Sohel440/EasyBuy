import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getOrderDetails } from "../features/order/orderAsynThunk";
import PageTitle from "../components/PageTitle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../OrderStyles/OrderDetails.css";
import { toast } from "react-toastify";
import Loader from "../components/Loader";
import { removeErrors } from "../features/order/order.slice";

const OrderDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { order, loading, error } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(getOrderDetails(id));
    if (error) {
      toast.error(error, { position: "top-center", autoClose: 3000 });
      dispatch(removeErrors());
    }
    console.log("hello");
  }, [dispatch, id, error]);

  const {
    shippingInfo = {},
    orderItems = [],
    paymentInfo = {},
    orderStatus,
    shippingPrice,
    taxPrice,
    totalPrice,
    itemPrice,
    paidAt,
  } = order;

  const paymentStatus = paymentInfo?.status ==='succeeded'?'Paid':'Not Paid'
  const finalOrderStatus = paymentStatus === 'Not Paid'?'Cancelled':orderStatus;
  const orderStatusClass = finalOrderStatus === 'Delivered' ? 'status-tag delivered': `status-tag ${finalOrderStatus.toLowerCase()}`
  const paymentStatusClass = `pay-tag ${paymentStatus === 'Paid'?'paid':'not-paid'}`
  return (
    <div>
      <PageTitle title={"Order Id"} />
      <Navbar />

      {loading ? (
        <Loader />
      ) : (
        <div className="order-box">
          <h2 className="table-title">Order Items</h2>
          <table className="table-main">
            <thead>
              <tr>
                <th className="head-cell">Image</th>
                <th className="head-cell">Name</th>
                <th className="head-cell">Quantity</th>
                <th className="head-cell">Price</th>
              </tr>
            </thead>
            <tbody>
              {orderItems.map((item) => (
                <tr className="table-row">
                  <td className="table-cell">
                    <img src= {item.image} alt="" className="item-img" />
                  </td>
                  <td className="table-cell">{item.name}</td>
                  <td className="table-cell">{item.quantity}</td>
                  <td className="table-cell">{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Shipping summary */}

          <div className="table-block">
            <h2 className="table-title"> Shipping Info</h2>
            <table className="table-main">
              <tbody>
                <tr className="table-row">
                  <th className="table-cell">Address</th>
                  <td className="table-cell">
                    {" "}
                    {shippingInfo.address},{shippingInfo.state}{shippingInfo.country}{shippingInfo.pincode}{shippingInfo.city}
                  </td>
                </tr>
                <tr className="table-row">
                  <th className="table-cell">Phone Number</th>
                  <td className="table-cell">{shippingInfo.phoneNumber}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* order summary */}

          <div className="table-block">
            <h2 className="table-title">Order summary</h2>
            <table className="table-main">
              <tbody>
                <tr className="table-row">
                  <th className="table-cell">Order status</th>
                  <td className="table-cell">
                    <span className={orderStatusClass}>{finalOrderStatus}</span>
                  </td>
                </tr>
                <tr className="table-row">
                  <th className="table-cell">Payment</th>
                  <td className="table-cell">
                    <span className={paymentStatusClass}>{paymentStatus}</span>
                  </td>
                </tr>
                <tr className="table-row">
                  <th className="table-cell">Paid At</th>
                  <td className="table-cell">
                    { new Date(paidAt).toLocaleString()}
                  </td>
                </tr>
                <tr className="table-row">
                  <th className="table-cell">Item price</th>
                  <td className="table-cell">{itemPrice}</td>
                </tr>
                <tr className="table-row">
                  <th className="table-cell">Tax price</th>
                  <td className="table-cell">{taxPrice}</td>
                </tr>
                <tr className="table-row">
                  <th className="table-cell">Shipping price</th>
                  <td className="table-cell">{shippingPrice}</td>
                </tr>
                <tr className="table-row">
                  <th className="table-cell">Total price</th>
                  <td className="table-cell">{totalPrice}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default OrderDetails;
