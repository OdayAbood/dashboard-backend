const express = require("express");

const app = express();

const leaveRoute = require("./routes/leaveRoute");

const userRoute = require("./routes/userRoute");

const employeeRoute = require("./routes/employeeRoute");

const payrollRoute  = require("./routes/payrollRoute");

const cors = require("cors");

require("dotenv").config();

const mongoose = require("mongoose");

const cookieParser = require("cookie-parser");

const checkIfuser = require("./middleware/checkUser");

app.use(express.json());

app.use(cookieParser());

app.use(cors({
    origin : 'http://localhost:3000',
    credentials : true
}))

mongoose.connect(process.env.MONGODB_URI )
.then(()=>{
    console.log("connected db on" , process.env.MONGODB_URI);
    app.listen(process.env.PORT,()=>{
        console.log("we are listening on port" , process.env.PORT);
    })
})

app.get("/api" , checkIfuser);

app.use("/api/leave" , leaveRoute);

app.use("/api/user",userRoute);

app.use("/api/employee",employeeRoute);

app.use("/api/payroll" , payrollRoute);