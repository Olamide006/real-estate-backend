import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./src/routes/owner.routes.js"
import path from "path"

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname, "src","uploads")));




const PORT = process.env.PORT || 8888;


app.use("/" , userRouter)


app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
