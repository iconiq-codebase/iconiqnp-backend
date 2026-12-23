import "dotenv/config";
import fs from "fs";
import mysql from "mysql2/promise";
import { getDatabaseOptions } from "../config/database-options.js";

const sql = fs.readFileSync(new URL("../../database/schema.sql", import.meta.url),"utf8");

const connection = await mysql.createConnection({
  ...getDatabaseOptions(),
  multipleStatements: true,
});

await connection.query(sql);
console.log("Schema applied");
await connection.end();
