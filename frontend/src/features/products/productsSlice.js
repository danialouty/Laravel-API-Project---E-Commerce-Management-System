// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
// import api from '../../api'

// export const fetchProducts = createAsyncThunk(
//   'products/fetchProducts',
//   async () => {
//     const response = await api.get('/products')
//     return response.data.data
//   },
// )

// const productsSlice = createSlice({
//   name: 'products',
//   initialState: {
//     items: [],
//     status: 'idle',
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchProducts.pending, (state) => {
//         state.status = 'loading'
//         state.error = null
//       })
//       .addCase(fetchProducts.fulfilled, (state, action) => {
//         state.status = 'succeeded'
//         state.items = action.payload
//       })
//       .addCase(fetchProducts.rejected, (state) => {
//         state.status = 'failed'
//         state.error = 'تعذر تحميل المنتجات.'
//       })
//   },
// })

// export default productsSlice.reducer