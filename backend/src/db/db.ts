import mongoose from "mongoose"
import { env } from "../config/envConfig.js"
import { logger } from "../utils/logger.js"


const connectToDB =  async() => {

    await mongoose.connect(env.MONGO_URI)
    .then(() => logger.info("MongoDB connected"))
    .catch((err) => {
        logger.error("MongoDB connection failed", {
            error: err instanceof Error ? err.message : String(err)
        });
        throw err;
    })
}

export default connectToDB;
