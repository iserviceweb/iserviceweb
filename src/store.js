
import { configureStore } from '@reduxjs/toolkit';
import paymentReducer from  "./features/Payment/PaymentSlice";

export const store = configureStore({
    reducer: {
      payment: paymentReducer,
    },
  });


