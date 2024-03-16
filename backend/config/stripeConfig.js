
import Stripe from "stripe";

const stripe = new Stripe(
    "sk_test_51OPoXWJIuFCCTBU94p7zU2ZihQLDas24gRAigHdYDrS2G574gPOlv1BVIMYJHac3UGxqCQnWv8AFgGwqRIIKGd7y00uHuw5wx4",
    {
      apiVersion: "2020-08-27", // Specify the API version
    }
  );



export default  stripe;