const User = require("../models/userModel") ;

const Payroll = require("../models/payrollModels");

const LeaveRequest = require("../models/leaveModel");

const bcrypt = require("bcrypt")

const newEmployee = async (req , res) =>{
    const {name , password , email} = req.body;

    if(!name || !email) return res.json({succeed : false , mess:"All fields Are required"});
    if(password.length < 6 || !password) return res.json({succeed : false , mess:"The password should be at least 6 charecters" }); 

    try{

    const isUserExist = await User.findOne({email}) ;

   if(isUserExist) return res.json({succeed : false , mess:"This email is already in use"});

   console.log(isUserExist)

    const salt = await bcrypt.genSalt(10);

    const hash = await bcrypt.hash(password , salt) ;

    console.log("The hash passorwd is  :",hash);

    
    const newUser = await User.create({name, email , password:hash , employee : true , role:"employee"});

    const pay = await Payroll.create({userid : newUser._id , message : "No thing"});

    res.json({succeed : true , mess:"The user is signed up" , user : newUser , pay});

    }

    catch(err){
        res.status(401).json({succeed : false , err})
    }

}
const fireEmployee = async (req ,res) =>{
    const  employeeid = req.params.employeeid ; 
       console.log(req.path , req.method);
    try{
        await User.findByIdAndUpdate({_id : employeeid} , {team : false , role : "firedemployee" ,  employee : false , banded : true}) ;
        res.json({succeed : true , mess:"The employyee is fired"});
    }
    catch(err){
        res.json({succeed :false , err})
    }
}
const showDetailEmp = async(req , res) =>{
       const  employeeid = req.params.employeeid ; 
          
       try {
         const employee = await User.findById({_id : employeeid}).select("-password");

         const pays = await Payroll.find({userid : employeeid});

         const leaves = await LeaveRequest.find({userid : employeeid});
         
         res.json({succeed : true , mess:"The employee is here" , employee , leaves , pays});
       }
       catch(err){
         res.json({succeed :false , err})
       }
}
const getALLEmployees = async(req , res)=>{
   
  
     try{
        const employees = await User.find({role : "employee" , employee:true});
        
        res.json({succeed : true , employees});
     }
     catch(err){
        console.log(err);
         res.status(404).json({succeed : false , err  , mess:"hello from the all employes"});
     }
}

const recentsEmployee = async(req , res)=>{
    console.log("hello from recent employee")
    try {

        const employees = await User.find({role : "employee"}).sort({createdAt : -1}).limit(4);
        const Emp = await User.find({role : "employee"});
        const numberOfEmp = Emp.length
        const FirEmp = await User.find({role : "firedemployee"});
        const numOfFirEmp = FirEmp.length
        
        res.json({succeed : true , employees , numOfFirEmp , numberOfEmp});

        console.log(employees.length)
    }
    catch(err){
        res.json({succeed : false , err});
    }
}
module.exports = {newEmployee, fireEmployee , showDetailEmp , getALLEmployees ,  recentsEmployee};