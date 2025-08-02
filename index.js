import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import dotenv from "dotenv";
import router from "./routers/playerRouter.js";
import teamRouter from "./routers/teamRouters.js";
import matchRouter from "./routers/matchRouter.js";


dotenv.config(); // Load .env variables

const app = express();
const mongoUrl = process.env.MONGO_URL;

mongoose.connect(mongoUrl).then(() => {
  console.log("connected to database");
}).catch((err) => {
  console.log("connection failed " + err);
});

app.use(bodyParser.json());

app.use("/api/players", router);
app.use("/api/teams", teamRouter);
app.use("/api/matches", matchRouter);


app.listen(3000, () => {
  console.log("Server started on port 3000");
});
