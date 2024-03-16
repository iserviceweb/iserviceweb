// backend/server.js
import express from "express";
import bodyParser from "body-parser";
import paymentRoutes from "./routes/paymentRouter.js";
import cors from "cors";

const app = express();

app.use(cors());
app.use(bodyParser.json());

// routes here
app.use("/api/payment", paymentRoutes);


app.listen( process.env.PORT || 3001, () => {
  console.log(`Server is running on port ${process.env.PORT || 3001}`);
});

export default paymentRoutes;



