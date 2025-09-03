const { json } = require("express");
const  LeaveRequest = require("../models/leaveModel");
const User = require("../models/userModel");

const newLeave = async (req , res)=>{
      const {name , content} = req.body ; 

    if(!name || !content) return res.json({succeed:false , mess:"All fields are required"})

    const leave = {   name , content ,  userid:req.user._id}
    try{
        const newLeave = await LeaveRequest.create(leave) ;
        res.json({succeed : true , mess:"The task add it correctly" , leave:newLeave});
    }
    catch(err){
        res.json({succeed : false , err});
    }
}

const deleteLeave =async (req ,res) =>{
    const id = req.params.leaveid ;
    try{
        const leave = await  LeaveRequest.findByIdAndDelete({_id : id});
        res.json({succeed : true , mess:"The leave delete it correctly" , leave});
    }
    catch(err){
        res.json({succeed : false , err});
    }
}
const giveProjectToTeam = async (req , res)=>{
    const id = req.params.leaveid ;
    const {teamid }= req.body ;
    try {
        await  LeaveRequest.findByIdAndDelete({_id:id} , {teamid}) ;
        res.json({succeed : true , mess:"update it "});
    }
    catch(err){
        res.json({succeed : false , err})
    }
}
const showDetailLeave = async(req , res) =>{
       const  leaveid = req.params.leaveid ; 
       try {
         const leave = await LeaveRequest.findById({_id : leaveid});

         const userid = leave.userid ;

         const employee = await User.findById({_id : userid}).select("-password");

         res.json({succeed : true , mess:"The leave is here" , leave , employee});
       }
       catch(err){
         res.json({succeed :false , err})
       }
}
const giveLeave = async (req , res) =>{

   
    const leaveid = req.params.leaveid ;
    

    try {
        
        const leave = await LeaveRequest.findByIdAndUpdate({_id : leaveid} , {status :  "accepted" , completed : true} , {new : true});
        

        res.json({succeed : true , leave})
    }
    catch(err){
        res.json({succeed : false , err});
    }
}
const refuseLeave = async (req , res) =>{
    const leaveid = req.params.leaveid ;

    try {
        const leave = await LeaveRequest.findByIdAndUpdate({_id : leaveid} , {status :  "refused" , completed:true} , {new : true})

        res.json({succeed : true , leave})
    }
    catch(err){
        res.json({succeed : false , err});
    }
}
const getAllLeaves = async(req , res)=>{
    
   
     try{
        const leaves = await LeaveRequest.find({completed : false});
        
        res.json({succeed : true , leaves});
     }
     catch(err){
        console.log(err);
         res.status(404).json({succeed : false , err  , mess:"hello from the all employes"});
     }
}
const getLeavellUser= async(req , res)=>{
  
    
    const {_id} =  req.user;
   
     try{
        const leaves = await LeaveRequest.find({userid : _id });
    
        res.json({succeed : true , leaves});
     }
     catch(err){
        console.log(err);
         res.status(404).json({succeed : false , err  , mess:"hello from the all employes"});
     }
}
const recentLeaves = async (req , res)=>{
    try{
        const leaves = await LeaveRequest.find();
        const numOfLeaves = leaves.length ;
        const pendLeaves =  await LeaveRequest.find({completed : false});
        const numPfPendLeaves = pendLeaves.length;
        const recentLeaves = await LeaveRequest.find().sort({createdAt : -1}).limit(4);

        res.json({succeed : true , numOfLeaves , numPfPendLeaves , recentLeaves});
    }
    catch(err){
        res.json({succeed : false , err})
    }
}
module.exports = {newLeave , deleteLeave , giveProjectToTeam , showDetailLeave  , giveLeave , refuseLeave , getAllLeaves , getLeavellUser , recentLeaves} ;