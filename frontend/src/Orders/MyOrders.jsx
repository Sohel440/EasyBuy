import React, { useEffect } from 'react'
import '../OrderStyles/MyOrders.css'
import Navbar from '../components/Navbar'
import PageTitle from '../components/PageTitle'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { LaunchOutlined } from '@mui/icons-material'
import { useDispatch, useSelector } from 'react-redux'
import { getMyOrderThunk } from '../features/order/orderAsynThunk'
import Loader from '../components/Loader'

 

const MyOrders = () => {

    const dispatch = useDispatch();
const {orders , loading ,error} = useSelector(state=>state.order);

useEffect(()=>{
   dispatch(getMyOrderThunk());

},[])
// // console.log(orders);
  return (
    <>
      <Navbar />
      <PageTitle title={"User orders"} />
      {loading ? (<Loader/>): 
      orders.length >  0 ? (<div className="my-orders-container">
        <h1>My Order</h1>
        <div className="table-responsive">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order Id</th>
                <th>Items Count</th>
                <th>Status</th>
                <th>Total Price</th>
                <th>View Order</th>
              </tr>
            </thead>
            <tbody>
              {orders?.map((item) => ( 
                <tr key={item._id}>
                  <td>{item._id}</td>
                  <td>{item.orderItems.length}</td>
                  <td>Proccesing</td>
                  <td>{item.totalPrice}</td>
                  <td>
                    <Link to={`/order/${item._id}`}>
                      <LaunchOutlined />
                    </Link>
                  </td>
                </tr>
              ))
            }
            </tbody>
          </table>
        </div>
      </div>) : (
        <div className="no-orders">
          <p className='no-order-message'>
            No Order Found
          </p>
        </div>
      )}
      <Footer />
    </>
  );
}

export default MyOrders
