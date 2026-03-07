// src/redux/rootReducer.ts
import { combineReducers } from '@reduxjs/toolkit'
import { apiSlice } from './api/userApi'
import counterReducer from './slices/counterSlice'
import cartReducer from './slices/cartSlice'


const rootReducer = combineReducers({
  [apiSlice.reducerPath]: apiSlice.reducer,
  counter: counterReducer,
  cart: cartReducer,
})

export type RootState = ReturnType<typeof rootReducer>
export default rootReducer
