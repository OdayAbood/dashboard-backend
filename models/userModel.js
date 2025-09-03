const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name : {
        type : String , 
        required : true ,
    } ,
    employee : {
        type : Boolean , 
        required : true , 
        default : false 
    } ,
    role : {
        type : String , 
        required : true , 
        default : "user"
    } , 
    email : {
        type : String , 
        required : true , 
    },
    password : {
        type : String , 
        required : true , 
        minlength : 6 ,
    },
    banded : {
        type : Boolean,
        required : true , 
        default : false
    } ,
   
}, {timestamps : true});

const User = mongoose.model("User" , userSchema);

module.exports = User ;