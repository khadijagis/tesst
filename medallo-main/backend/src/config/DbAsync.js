import connection from "./database.js";
// Define your models
import "../model";

// async database tables
async function recreateTables() {
    try {
        await connection.sync({ force: true }); // This will drop and recreate all tables
    } catch (error) {
        console.log("errror " + error);
        process.exit(1);
    }
}

recreateTables();