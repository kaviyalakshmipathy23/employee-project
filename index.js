const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const employeeRouter = require("./router/employeeRouter");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/employee",employeeRouter);
mongoose.connect("mongodb://127.0.0.1:27017/EmployeeManagement")
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });
    })
    .catch((err) => {
        console.log(err);
    });