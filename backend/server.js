const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

require("dotenv").config();

const authRoute = require("./routes/auth");
const postRoute = require("./routes/posts");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// IMAGE STORAGE
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname);
  },
});

const upload = multer({ storage });


// IMAGE UPLOAD API
app.post("/api/upload", upload.single("image"), (req, res) => {
  res.status(200).json(req.file.filename);
});


app.use("/api/auth", authRoute);
app.use("/api/posts", postRoute);
app.listen(5000, () => {
  console.log("Server running");
});