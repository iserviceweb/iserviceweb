// backend/routes/payment.js
import express from "express";
const router = express.Router();
import Stripe from "stripe";

const stripe = new Stripe(
  "sk_test_51OPoXWJIuFCCTBU94p7zU2ZihQLDas24gRAigHdYDrS2G574gPOlv1BVIMYJHac3UGxqCQnWv8AFgGwqRIIKGd7y00uHuw5wx4",
  {
    apiVersion: "2020-08-27", // Specify the API version
  }
);

router.post("/create-payment-intent", async (req, res) => {
  res.set(
    "Content-Security-Policy: script-src 'self' 'nonce-your_generated_nonce'"
  );
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: req.body.amount,
      currency: "usd", // Replace with your desired currency
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("Error creating PaymentIntent:", error);
    res.status(500).send({ error: "Internal Server Error" });
  }
});

router.post("/subscribe", async (req, res) => {
  const { amount, interval } = req.body;
  try {
    const price = await stripe.prices.create({
      product: "prod_PGyXtFAo2SjXFJ",
      unit_amount: amount,
      currency: "usd",
      recurring: {
        interval,
      },
    });
    res.status(200).json({
      message: "User Subscribered successfully!",
    });
  } catch (e) {
    res.status(400).json({
      error: e.message,
    });
  }
});

router.post("/subscription", async (req, res) => {
  const { email, priceId } = req.body;

  const customer = await stripe.customers.create({
    email,
  });

  try {
    // Create the subscription. Note we're expanding the Subscription's
    // latest invoice and that invoice's payment_intent
    // so we can pass it to the front end to confirm the payment
    const subscription = await stripe.subscriptions.create({
      customer: customer.customerId,
      items: [
        {
          price: priceId,
        },
      ],
      payment_behavior: "default_incomplete",
      payment_settings: { save_default_payment_method: "on_subscription" },
      expand: ["latest_invoice.payment_intent"],
    });

    res.send({
      subscriptionId: subscription.id,
      clientSecret: subscription.latest_invoice.payment_intent.client_secret,
    });
  } catch (error) {
    return res.status(400).send({ error: { message: error.message } });
  }
});

async function createSubscription(createSubscriptionRequest) {
  // create a stripe customer
  const prices = {
    price_1OSQa5JIuFCCTBU9Ss0BnzNy: "price_1OiN0oJIuFCCTBU9bszUTert",
    price_1OfTMbJIuFCCTBU914D48xbg: "price_1OiN1eJIuFCCTBU9k4ubK6Kz",
    price_1OfTnKJIuFCCTBU9fP6Ib2bH: "price_1OiN1xJIuFCCTBU9uEevyraY",
    price_1OfTOXJIuFCCTBU9RL3Kc7m1: "price_1OjRf6JIuFCCTBU9Rkbl7S6J",
    price_1OfTQrJIuFCCTBU9K8hk2vEb: "price_1OjRfWJIuFCCTBU955FNorzE",
    price_1OfTnqJIuFCCTBU9JRsfpgtl: "price_1OjRftJIuFCCTBU9WMnjHGPX",
  };
  const customer = await stripe.customers.create({
    name: createSubscriptionRequest.body.name,
    email: createSubscriptionRequest.body.email,
    payment_method: createSubscriptionRequest.body.paymentMethod,
    invoice_settings: {
      default_payment_method: createSubscriptionRequest.body.paymentMethod,
    },
  });

  // get the price id from the front-end
  const priceId = createSubscriptionRequest.body.priceId;

  // create a stripe subscription
  const subscription = await stripe.subscriptions.create({
    customer: customer.id,
    items: [{ price: priceId }],
    add_invoice_items: [
      {
        price: prices[priceId],
      },
    ],
    payment_settings: {
      payment_method_options: {
        card: {
          request_three_d_secure: "any",
        },
      },
      payment_method_types: ["card"],
      save_default_payment_method: "on_subscription",
    },
    expand: ["latest_invoice.payment_intent"],
  });

  // const invoiceItem = await stripe.invoiceItems.create({
  //   customer: customer.id,
  //   price: 'price_1OfTWoJIuFCCTBU9mgU99wG4',
  // });
  // console.log(invoiceItem);
  // return the client secret and subscription id
  return {
    clientSecret: subscription.latest_invoice.payment_intent.client_secret,
    subscriptionId: subscription.id,
    //invoiceItem: invoiceItem.id
  };
}

router.post("/create-subscription", async (req, res) => {
  const subscription = await createSubscription(req);
  res.status(200).json(subscription);
});

export default router;
