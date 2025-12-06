import { configureStore } from '@reduxjs/toolkit'
import productReducer from '../features/products/product.slice'
import UserReducer from '../features/user/user.silce';
import cartSlice from '../features/cart/cart.slice'
import orderSlice from '../features/order/order.slice'
import adminSlice from '../features/admin/admin.slice'
export const store = configureStore({
  reducer: {
    product: productReducer,
    user: UserReducer,
    cart:cartSlice,
    order:orderSlice,
    admin : adminSlice,
  },
})