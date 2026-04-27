import mongoose from 'mongoose'

const orderschema = new mongoose.Schema({
    userid: { type: String, required: true },
    items: { type: Object, required: true },
    amount: { type: Number, required: true },
    phone: { type: Number, required: true },
    address: { type: Object, required: true },
    date: { type: Date, default: Date.now() },
    payment: { type: Boolean, default: true },
})

const ordermodel = mongoose.models.order || mongoose.model("order", orderschema);

export default ordermodel;