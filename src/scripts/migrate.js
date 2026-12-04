import "dotenv/config";
import fs from "fs";
import mysql from "mysql2/promise";

const sql = fs.readFileSync(new URL("../../database/schema.sql", import.meta.url),"utf8");

const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  multipleStatements: true,
});

await connection.query(sql);
console.log("Schema applied");
await connection.end();