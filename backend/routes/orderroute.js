import express from 'express'
import authmiddleware from '../middleware/auth.js'
import { listorder, placeorder, userorders } from '../cntrolers/ordercontroler.js'

const orderrouter = express.Router();

orderrouter.post("/place", authmiddleware, placeorder);
orderrouter.post("/userorders", authmiddleware, userorders);
orderrouter.get("/list", listorder);

export default orderrouter;