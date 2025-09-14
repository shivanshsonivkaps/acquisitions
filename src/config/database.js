import 'dotenv/config';


import { drizzle } from 'drizzle-orm/neon-http';
import {neon} from '@neondatabase/serverless';
const sql = neon(process.env.DATABASE_URL);
// const sql = process.env.DB_URL;
const db = drizzle(sql);

export {db , sql};
