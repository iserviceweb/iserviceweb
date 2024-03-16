 import {createPaymentIntentService, subscribePaymentService, subscriptionPaymentService, createSubscriptionService} from '../services/paymentService.js';



const createPaymentIntentController= async (req, res) => {
    const paymentIntent = await  createPaymentIntentService(req.body);
    res.set(
      "Content-Security-Policy: script-src 'self' 'nonce-your_generated_nonce'"
    );
    if (!paymentIntent.error)
        res.status(200).json(paymentIntent);
    else
        res.status(500).json(paymentIntent);
}

const subscribePaymentController = async (req, res) => {
    const subscribePayment = await  subscribePaymentService(req.body);
    if (!subscribePayment.error)
      res.status(200).json(subscribePayment);
     else
      res.status(400).json(subscribePayment);
}

const subscriptionPaymentController = async (req, res) => {

    const subscriptionPayment = await subscriptionPaymentService(req.body);

    if (!subscriptionPayment.error)
        res.status(200).send(subscriptionPayment);
    else
        res.status(400).send(subscriptionPayment);
  }


const createSubscriptionController = async (req, res) => {
    const subscription = await createSubscriptionService(req);
    res.status(200).json(subscription);
  };


export {
    createPaymentIntentController,
    subscribePaymentController,
    subscriptionPaymentController,
    createSubscriptionController
}