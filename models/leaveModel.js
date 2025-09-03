const  mongoose = require("mongoose");

const LeaveSchema = new mongoose.Schema({
    userid:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "User" ,
        required: true
    },
    name  : {
        type : String , 
        required : true
    },
    content : {
        type : String , 
        required : true 
    } ,
    completed : {
        type : Boolean , 
        required : true , 
        default : false
    },
    status : {
        type : String ,
        required : true , 
        default  :"waiting"
    }
} , {timestamps : true})
const LeaveRequest = mongoose.model("LeaveRequest" , LeaveSchema);

module.exports = LeaveRequest ;