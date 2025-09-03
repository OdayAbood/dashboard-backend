const Payroll = require("../models/payrollModels");


const addSalary = async (req , res)=>{
    const userid = req.params.userid ;
    const {salary , message} = req.body ;

    try {
        if(!salary || !message) return res.json({succeed : false , mess: "All fields are required"});

        const employee = await Payroll.findOneAndUpdate({userid} , {salary , message} , {new : true});

        res.json({succeed : true , mess:"The salary add it" , employee})
    }
    catch(err){
        res.status(401).json({succeed : false , err});
    }
}
const addBounce= async (req , res)=>{
    const {bounce , message} = req.body ;
    const userid = req.params.userid ;

    try {
        if(!bounce || !message) return res.json({succeed : false , mess: "All fields are required"});

        const prePay =  await Payroll.findOne({userid});

        const preBounce = prePay.bounce;

        const pay = await Payroll.create({userid , bounce : bounce + preBounce , message});

        res.json({succeed : true , mess:"The bounce add it" , pay})
    }
    catch(err){
        res.status(401).json({succeed : false , err});
    }
}
const addSalaryDeduction = async (req , res)=>{
    const {salaryDeduction , message} = req.body ;
    const userid = req.params.userid ;

    console.log(req.path , req.body)

    try {
        if(!salaryDeduction || !message) return res.json({succeed : false , mess: "All fields are required"});

         const prePay =  await Payroll.findOne({userid});

        const preDed = prePay.salaryDeduction;

                const pay = await Payroll.create({userid , salaryDeduction : salaryDeduction + preDed , message});

        res.json({succeed : true , mess:"The salary Deduction add it" , pay})
    }
    catch(err){
        res.status(401).json({succeed : false , err});
    }
}

const resetBounceAndDeductin = async (req , res) =>{
    const userid = req.params.userid ;

    try {
        if(!salaryDeduction) return res.json({succeed : false , mess: "All fields are required"});

        const pay = await Payroll.findByIdAndUpdate({userid} , {bounce : 0 , salaryDeduction : 0} , {new : true});

        res.json({succeed : true , mess:"The salary Deduction add it" , pay})
    }
    catch(err){
        res.status(401).json({succeed : false , err});
    }
}
const getAllPayroll= async(req , res)=>{

     try{
        const pays = await Payroll.find({completed : false});
        res.json({succeed : true , pays});
     }
     catch(err){
        console.log(err);
         res.status(404).json({succeed : false , err  , mess:"hello from the all employes"});
     }
}
const getPayrollUser= async(req , res)=>{
  
    const userid =  req.user._id;
     try{
        const pays = await Payroll.find({userid});
      
        res.json({succeed : true , pays});
     }
     catch(err){
        console.log(err);
         res.status(404).json({succeed : false , err  , mess:"hello from the all employes"});
     }
}

module.exports = {addBounce , addSalary , addSalaryDeduction , resetBounceAndDeductin , getAllPayroll , getPayrollUser}
