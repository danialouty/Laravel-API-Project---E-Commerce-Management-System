import { createSlice } from '@reduxjs/toolkit'

const  initialState = {
    items: [],
  }

const cartSlice = createSlice({
  name: 'cart',

  initialState,

  reducers: {
    // add
    addItem: (state, action) => {
      state.items.push(action.payload)
    },

    // Delete by id
    removeItem: (state, action) => {
      const itemIndex = state.items.findIndex(
        (item) => item.id === action.payload,
      )

      if (itemIndex !== -1) {
        state.items.splice(itemIndex, 1)
      }
    },

     //empty
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addItem, removeItem, clearCart } = cartSlice.actions

export default cartSlice.reducer
