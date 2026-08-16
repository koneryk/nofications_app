import 'dotenv/config';
import Pool from 'pg-pool'
const pool = new Pool({
    user: process.env.POSTGRES_USER,
    host: process.env.POSTGRES_HOST,
    database: process.env.POSTGRES_BD,
    password: process.env.POSTGRES_PASSWORD,
    port: process.env.POSTGRES_PORT
})
//console.log("проверка")
export default pool

