const jwt = require("jsonwebtoken");

const User = require("../models/userModel");

const requireOwner = async (req , res , next) =>{
    const token  = req.cookies.jwt ;
    if(!token) return res.json({succeed : false , mess:"The token is not valid"})

    const {id} = jwt.verify(token ,process.env.SECRET_TOKEN_JWT);

    const user = await User.findById({_id : id}).select("-password");

    if(!user) return  res.json({succeed : false , mess:"The user is not exist "})

    if(user.role !=="owner") return res.status(400).json({succeed : false , mess:"You are not the owner"});

    // res.json({succeed : true , mess:"Welcome Boss"});
    next();
}

module.exports = requireOwner ;