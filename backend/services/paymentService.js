import stripe from '../config/stripeConfig.js';

const createPaymentIntentService = async (body) =>
{
    try {
        const paymentIntent = await stripe.paymentIntents.create({
          amount: body.amount,
          currency: "usd", // Replace with your desired currency
        });
        return {
            clientSecret: paymentIntent.client_secret
        }
      } catch (error) {
        console.error("Error creating PaymentIntent:", error);
        return {
            error:"Internal Server Error"
        }
      }
}

const subscribePaymentService = async (body) =>
{
    const { amount, interval } = body;
    try {
      const price = await stripe.prices.create({
        product: "prod_PGyXtFAo2SjXFJ",
        unit_amount: amount,
        currency: "usd",
        recurring: {
          interval,
        },
      });

      return {
        message: "User Subscribered successfully!",
      }
    } catch (e) {
        return {
            error: e.message
        }
    }
}

const subscriptionPaymentService = async (body) =>
{
    const { email, priceId } = body;
  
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
      return {
        subscriptionId: subscription.id,
        clientSecret: subscription.latest_invoice.payment_intent.client_secret
      };
    } catch (error) {
      return { error: { message: error.message }};
    }
}


const createSubscriptionService = async (createSubscriptionRequest) => {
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

export  {
    createPaymentIntentService,
    subscribePaymentService,
    subscriptionPaymentService,
    createSubscriptionService
}

