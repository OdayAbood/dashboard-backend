
const express =  require("express");

const router = express.Router();

const requireOwner = require("../middleware/requireOwner");

const {newEmployee , fireEmployee , showDetailEmp , getALLEmployees ,  recentsEmployee} = require("../controller/employeeController");

router.use(requireOwner);

router.post("/newemployee" , newEmployee);

router.get("/employee/:employeeid" , showDetailEmp);

router.get("/employees" , getALLEmployees);

router.patch("/fire/:employeeid" , fireEmployee);

router.get("/recent" , requireOwner , recentsEmployee );

// router.patch("/addemployeetoteam/:employeeid" , addEmployeeToTeam);

module.exports = router ;