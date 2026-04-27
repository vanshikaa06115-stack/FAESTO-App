// import usermodel from "../models/usermodel.js"

// // add items to user cart
// const addtocart = async (req, res) => {
//     try {
//         let userdata = await usermodel.findOne({ _id: req.body.userid })
//         let cartdata = await userdata.cartdata;
//         if (!cartdata[req.body.itemid]) {
//             cartdata[req.body.itemid] = 1;
//         }
//         else {
//             cartdata[req.body.itemid] += 1;
//         }
//         await usermodel.findByIdAndUpdate(req.body.userid, { cartdata });
//         res.json({ success: true, message: "Added Successfully" });
//     } catch (error) {
//         console.log(error);

//         res.json({ success: false, message: "Error" });

//     }
// }

// // remove items from user cart
// const removefromcart = async (req, res) => {
//     try {
//         let userdata = await usermodel.findOne({ _id: req.body.userid })
//         let cartdata = await userdata.cartdata;

//         // if (cartdata[req.body.itemid] === 0) {
//         //     cartdata[req.body.itemid].remove();
//         // }
//         if (cartdata[req.body.itemid] > 0) {
//             cartdata[req.body.itemid] -= 1;
//         }

//         await usermodel.findByIdAndUpdate(req.body.userid, { cartdata });
//         res.json({ success: true, message: "Removed SUccessfully" })
//     } catch (error) {
//         console.log(error);
//         res.json({ success: false, message: "Error" });
//     }
// }

// // fetch user cart data
// const getcart = async (req, res) => {
//     try {
//         let userdata = await usermodel.findOne({ _id: req.body.userid })
//         let cartdata = await userdata.cartdata;
//         res.json({ success: true, cartdata });
//     } catch (error) {
//         res.json({ success: false, message: "Error", cartdata: {} });
//     }
// }


// export { addtocart, removefromcart, getcart }

import usermodel from "../models/usermodel.js";

// Add items to user cart
const addtocart = async (req, res) => {
    try {
        const { userid, itemid } = req.body;

        if (!userid || !itemid) {
            return res.status(400).json({ success: false, message: "User ID and Item ID are required" });
        }

        // Use findOneAndUpdate to update the cart directly
        const updatedUser = await usermodel.findOneAndUpdate(
            { _id: userid },
            { $inc: { [`cartdata.${itemid}`]: 1 } }, // Increment the quantity
            { new: true } // Return the updated document
        );

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.json({ success: true, message: "Added successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

// Remove items from user cart
const removefromcart = async (req, res) => {
    try {
        const { userid, itemid } = req.body;

        if (!userid || !itemid) {
            return res.status(400).json({ success: false, message: "User ID and Item ID are required" });
        }

        // Use findOne to check and then modify the cart directly
        const updatedUser = await usermodel.findOneAndUpdate(
            { _id: userid, [`cartdata.${itemid}`]: { $gt: 0 } },  // Ensure item exists and quantity > 0
            { $inc: { [`cartdata.${itemid}`]: -1 } },  // Decrease the quantity
            { new: true } // Return the updated document
        );

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: "Item not found in cart" });
        }

        // If the quantity reaches zero, remove the item from the cart
        if (updatedUser.cartdata[itemid] === 0) {
            await usermodel.findOneAndUpdate(
                { _id: userid },
                { $unset: { [`cartdata.${itemid}`]: "" } } // Remove the item completely
            );
        }

        res.json({ success: true, message: "Removed successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}

// Fetch user cart data
const getcart = async (req, res) => {
    try {
        const { userid } = req.body;

        if (!userid) {
            return res.status(400).json({ success: false, message: "User ID is required" });
        }

        const userdata = await usermodel.findOne({ _id: userid });

        if (!userdata) {
            return res.status(404).json({ success: false, message: "User not found", cartdata: {} });
        }

        res.json({ success: true, cartdata: userdata.cartdata });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal server error", cartdata: {} });
    }
}

export { addtocart, removefromcart, getcart }
