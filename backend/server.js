// backend/server.js
import express from "express";
import bodyParser from "body-parser";
import paymentRoutes from "./routes/payment.js";
import cors from "cors";

const app = express();

app.use(cors());

app.use(bodyParser.json());

// Use your payment routes
app.use("/api/payment", paymentRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default paymentRoutes;



