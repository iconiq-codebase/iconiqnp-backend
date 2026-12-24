import mysql from "mysql2/promise"
import { getDatabaseOptions } from "./database-options.js";

export const pool = mysql.createPool({
    ...getDatabaseOptions(),
    waitForConnections:true,
    connectionLimit:10,
    dateStrings:["DATE"],
    allowPublicKeyRetrieval: true,
})
