// backend/routes/payment.js
import express from "express";
import {
  createPaymentIntentController,
  subscribePaymentController,
  subscriptionPaymentController,
  createSubscriptionController
} from '../controllers/paymentController.js';

const router = express.Router();

router.post("/create-payment-intent", createPaymentIntentController);
router.post("/subscribe", subscribePaymentController);
router.post("/subscription", subscriptionPaymentController);
router.post("/create-subscription", createSubscriptionController);

export default router;
