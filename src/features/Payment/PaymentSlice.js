import { createSlice } from '@reduxjs/toolkit'



const initialState = {
    clientSecret: null,
};

export const paymentSlice = createSlice({
    name: 'Payment',
    initialState,
    reducers: {
      SetClientSecret: (state, action) => {
       state.clientSecret = action.payload;
      },
    },
  })

export const { SetClientSecret} = paymentSlice.actions

export default paymentSlice.reducer;
