import foodModel from "../models/foodmodel.js";
import ordermodel from "../models/ordermodel.js";
import usermodel from '../models/usermodel.js'

// placing user order from frontend
const placeorder = async (req, res) => {
    try {
        const user = await usermodel.findById(req.body.userid);
        console.log(user, user.cartdata);

        let fooditems = {};
        let amount = 0;

        // req.body.address = "222 Broaday , New York, NY , 10038"
        // req.body.phone = '1245608900'
        // Use for...of to iterate over the cart items
        for (const [key, value] of Object.entries(user.cartdata)) {
            let food = await foodModel.findOne({ _id: key });
            console.log("FOOD:", food);
            fooditems[key] = {
                "name": food.name,
                "price": food.price,
                "quantity": value,
            };
            amount += (food.price * value)
        }
        amount += 50
        console.log(fooditems);

        // Create a new order
        const neworder = new ordermodel({
            userid: req.body.userid,
            items: fooditems,  // Update to use the food items from cart
            amount: amount,
            address: req.body.address,
            phone: req.body.phone,
        });


        // Save the new order
        await neworder.save();

        // Clear the user's cart data
        await usermodel.findByIdAndUpdate(req.body.userid, { cartdata: {} });

        res.status(200).send({ message: "Order created successfully" });


    } catch (error) {
        console.error("Error placing order:", error);
        res.status(500).send({ message: "Error placing order" });
    }
};


// user orders for frontend
const userorders = async (req, res) => {
    try {

        const orders = await ordermodel.find({ userid: req.body.userid })
        console.log(orders)
        res.json({ success: true, data: orders })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "error" })
    }
}


// admin orders listing
const listorder = async (req, res) => {
    try {
        const orders = await ordermodel.find({});
        res.json({ success: true, data: orders })
    } catch (error) {
        res.json({ success: false, message: "error" })
    }
}
export { placeorder, userorders, listorder };
