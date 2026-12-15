import "dotenv/config";
import fs from "fs";
import mysql from "mysql2/promise";

const sql = fs.readFileSync(new URL("../../database/schema.sql", import.meta.url),"utf8");

const options = process.env.DATABASE_URL
  ? { uri: process.env.DATABASE_URL }
  : {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    };

const connection = await mysql.createConnection({
  ...options,
  multipleStatements: true,
});

await connection.query(sql);
console.log("Schema applied");
await connection.end();