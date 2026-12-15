import mysql from "mysql2/promise"

const options = process.env.DATABASE_URL
  ? { uri: process.env.DATABASE_URL }
  : {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    };

export const pool = mysql.createPool({
    ...options,
    waitForConnections:true,
    connectionLimit:10,
    dateStrings:["DATE"],
    allowPublicKeyRetrieval: true,
})