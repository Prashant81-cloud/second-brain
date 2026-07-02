import {createClient} from '@supabase/supabase-js'
import { env } from './envConfig.js'

const supbase =  createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_KEY)

export default supbase  