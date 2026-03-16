// instance express and multer
const express = require("express");
const multer = require("multer");

const path = require("path");

//create server
const app = express();

const port = 3000;

//route
app.get("/", (req, res) => {
  res.send("Server is running !!");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

//create multer instance + storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "upload-files/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// app.post("/upload", upload.single("file"), (req, res) => {
// console.log(req.file.mimetype);
// res.json({
//   filename: req.file.filename,
//   size: req.file.size,
//   mimetype: req.file.mimetype,
// });
//});

app.post("/upload", upload.single("file"), (req, res) => {
  const fileUrl = `http://localhost:3000/upload-files/${req.file.filename}`;
  let rest = {
    filename: req.file.filename,
    size: req.file.size,
    mimetype: req.file.mimetype,
    url: fileUrl,
  };
  console.log(rest);
  res.json(rest);
});

//middleware for upload files in browser

app.use("/upload-files", express.static(path.join(__dirname, "upload-files")));

//for upload files
const fs = require("fs");

app.get("/files", (req, res) => {
  fs.readdir("./upload-files", (err, files) => {
    if (err) {
      return res.status(500).json({ error: "Error reading files" });
    }

    res.json(files);
  });
});
