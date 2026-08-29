import express from "express";
import authUser from "../middlewares/authUser.js";
import {
  getAllOreders,
  getUserOreders,
  placeOrderCOD,
} from "../controllers/orderController.js";
import { authSeller } from "../middlewares/authSeller.js";

const orderRouter = express.Router();

orderRouter.post("/cod", authUser, placeOrderCOD);
orderRouter.get("/user", authUser, getUserOreders);
orderRouter.get("/seller", authSeller, getAllOreders);

export default orderRouter;
