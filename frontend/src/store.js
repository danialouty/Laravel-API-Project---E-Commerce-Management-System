import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './features/products/cartitemSlice'

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
})

export default store
