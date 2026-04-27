import express from 'express'
import { addtocart, removefromcart, getcart } from '../cntrolers/cartcontroler.js'
import authmiddleware from '../middleware/auth.js';

const cartrouter = express.Router();

cartrouter.post('/add', authmiddleware, addtocart)
cartrouter.post('/remove', authmiddleware, removefromcart)
cartrouter.post('/get', authmiddleware, getcart)

export default cartrouter