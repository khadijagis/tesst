import express from "express";
import dotenv from "dotenv";

// // import utiles
// import "./utils/index.js";
// imported routes
import router from "./src/routes/index.js";


// import middlwares
import { notFound,errorHandler } from "./src/middleware/errorMiddleware.js";

dotenv.config();

const port = process.env.port || 3000;

// define express
const app = express();

// use json to handel data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// use routes
app.use("/", router);

// use error Middlewares
app.use(notFound);
app.use(errorHandler);


app.listen(port, function () {
  console.log("Server listening on port " + port + "...");
});
