import {z} from 'zod'
import dotenv from 'dotenv'

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().default(4000),
    JWT_SECRET: z.string(),
    MONGO_URI:z.string(),
    SUPABASE_URL:z.string(),
    SUPABASE_SERVICE_KEY:z.string(),
    FRONTEND_URL:z.string().optional(),
    CORS_ORIGIN:z.string().optional()

})

export const env = envSchema.parse(process.env);
