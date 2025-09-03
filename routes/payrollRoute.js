const express = require("express");

const router = express.Router();

const {addBounce , addSalary , addSalaryDeduction , resetBounceAndDeductin, getAllPayroll , getPayrollUser} = require("../controller/payrollController");

const requireOwner = require("../middleware/requireOwner");

const requireAuth = require("../middleware/rqeuireAuth")

router.patch("/update/salary/:userid" , requireOwner , addSalary);

router.post("/bounce/add/:userid" , requireOwner , addBounce);

router.post("/deduction/add/:userid" , requireOwner , addSalaryDeduction);

router.patch("/reset" , requireOwner , resetBounceAndDeductin);

router.get("/payrolls" , requireOwner , getAllPayroll ) ;

router.get("/payrolls/user" , requireAuth , getPayrollUser )

module.exports = router ;