import express from "express";
import { transactionRouter } from "./modules/transactions/transaction.routes.js";
import { errorHandler } from "./middleware/error.js";

export const app = express();
app.use(express.json());
//Tells Express to automatically read incoming JSON text from requests and turn it into a JavaScript object attached to req.body.

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok", service: "upiflow"
    });
});

app.get("/api/info", (req, res) => {
    res.json({
        Project: "upiflow", version: "1.0.0", description: "UPI Payment Flow API"
    });
});

app.use("/api/transactions", transactionRouter);
app.use(errorHandler);