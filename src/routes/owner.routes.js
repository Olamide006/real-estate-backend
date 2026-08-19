import express from "express"
import { addProperty, getUser, registerUser,getProperty, getProperties, deletePropertyController,  } from "../controllers/user.controller.js"
import multer from "multer"
import path from "path"


const userRouter = express.Router()

// Configure multer to store files in "uploads/" folder
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
  cb(null, path.join(process.cwd(), "src", "uploads")); // save in uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // unique file names
  },
});

const upload = multer({ storage });

userRouter.post("/create/user",  registerUser)
userRouter.post("/user",  getUser)
userRouter.post("/add/property", upload.array("images"),addProperty)
userRouter.get("/properties", getProperties);
userRouter.get("/property/:property_id", getProperty);
userRouter.delete("/delete/:property_id", deletePropertyController);




export default userRouter