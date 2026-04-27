import foodModel from "../models/foodmodel.js";
import fs from 'fs'


// add food item

const addfood = async (req, res) => {
    console.log(req.method);
    // console.log(req.body)

    let image_filename = `${req.file.filename}`;

    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    })
    console.log(food)
    try {
        await food.save();
        res.json({ success: true, message: "Food Added" })
    }
    catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}


// all food list

const listfood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({ success: true, data: foods })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "error" })
    }
}

// remove food item

const removefood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`, () => { })
        await foodModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "food removed" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "error" })
    }
}

export { addfood, listfood, removefood }