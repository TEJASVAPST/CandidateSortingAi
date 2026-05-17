const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const candidateRoutes = require("./routes/candidateRoutes");
const matchRoutes = require("./routes/matchRoutes");

const app = express();


// MIDDLEWARE

app.use(cors());
app.use(express.json());


// DATABASE CONNECTION

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((error) => {
    console.log(error);
});


// TEST ROUTE

app.get("/", (req, res) => {
    res.send("Backend Running");
});


// ROUTES

app.use("/api/candidates", candidateRoutes);
app.use("/api", matchRoutes);


// PORT

const PORT = process.env.PORT || 5000;


// SERVER START

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});