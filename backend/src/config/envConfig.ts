import {z} from 'zod'
import dotenv from 'dotenv'

dotenv.config();

const envSchema = z.object({
    PORT: z.coerce.number(),
    JWT_SECRET: z.string(),
    MONGO_URI:z.string(),
    SUPABASE_URL:z.string(),
    SUPABASE_SERVICE_KEY:z.string()

})

export const env = envSchema.parse(process.env);