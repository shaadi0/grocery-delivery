import express from "express";
import authUser from "../middlewares/authUser.js";
import { updateCart, getCart } from "../controllers/cartController.js";

const cartRouter = express.Router();   

cartRouter.post('/update', authUser, updateCart); // Update cart items
cartRouter.get('/', authUser, getCart); 

export default cartRouter;
