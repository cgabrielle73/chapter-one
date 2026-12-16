import express from 'express';
import databaseConnection from './config/db-connection.js';
import routes from './routes/index.js';

const app = express();
routes(app);

const dbConnection = await databaseConnection();

dbConnection.on("error", (error) => {
    console.error("An error occurred: ,", error);
});

dbConnection.once("open", () => {
    console.log("Connection open");
});

export default app;