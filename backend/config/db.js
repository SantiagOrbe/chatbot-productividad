// backend/config/db.js
const { Pool } = require('pg');

const pool = new Pool({
    user: 'santi',        
    host: 'localhost',
    database: 'focusly_db',  
    password: 'santicool24',
    port: 5432,
});

module.exports = pool;