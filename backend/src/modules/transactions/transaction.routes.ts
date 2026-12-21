import { Router } from "express";
import * as controller from "./transaction.controller.js";
// means calling all function from controller file

export const transactionRouter = Router(); // create new router instance


transactionRouter.get("/", controller.list); // list transactions
transactionRouter.post("/", controller.create); // create transaction
