import express from "express";
import cors from "cors";
import studentRoute from "./routes/studentRoute.js";

const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use("", [studentRoute]);

app.listen(3200, () => {
    console.log("Server is running on port 3200");
});