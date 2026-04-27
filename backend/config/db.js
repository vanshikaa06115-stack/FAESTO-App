import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://gaurav555:davesarpowertools@feasto.3j94d.mongodb.net/?retryWrites=true&w=majority&appName=feasto').then(() => console.log('DB connected'));
}