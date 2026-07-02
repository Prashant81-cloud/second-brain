import mongoose from "mongoose"
import { env } from "../config/envConfig.js"


const connectToDB =  async() => {

    await mongoose.connect(env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log(err))
}

export default connectToDB;