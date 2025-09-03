const mongoose = require("mongoose");

const payrollSchema = new mongoose.Schema({
    userid : {
        type : mongoose.Schema.Types.ObjectId , 
        ref : "User" , 
        required  :true ,
    } ,
     salary : {
        type : Number , 
        required : true , 
        default : 2000 ,
    },
    bounce : {
        type : Number , 
        required : true , 
        default : 0 
    } ,
    salaryDeduction : {
        type : Number , 
        required : true , 
        default : 0 
    },
    message : {
        type : String , 
        required : true ,
    }
}, {timestamps : true})

const Payroll = mongoose.model("Payroll" , payrollSchema);

module.exports = Payroll ;