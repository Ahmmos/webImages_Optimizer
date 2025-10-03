import mysql from "mysql2";


// Database connection
export const dbConnection = () => {
    const conn = mysql.createConnection({
        host: "localhost",   // or your DB host
        user: "root",        // your MySQL user
        password: "", // your MySQL password
        database: "erb_items"   // your database name
    });
    conn.connect((err) => {
        if (err) {
            console.error("Error connecting: " + err.stack);
            return;
        }
        console.log("Connected to MySQL database!");
    });
    return conn
}
