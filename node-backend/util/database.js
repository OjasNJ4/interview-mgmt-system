require('dotenv').config({ path: '../.env' })
const { Pool } = require('pg')

const pool = new Pool({
    connectionString: process.env.DB_URL,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
})

pool.on('connect', () => {
    console.log(`Connected to PostgreSQL database!`)
})

module.exports = pool