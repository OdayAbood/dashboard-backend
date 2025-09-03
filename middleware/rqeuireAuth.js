const jwt = require("jsonwebtoken");

const User = require("../models/userModel");

const requireAuth = async (req , res , next) =>{
    const token  = req.cookies.jwt ;
    if(!token) return res.json({succeed : false , mess:"The token is not valid"})

    const {id} = jwt.verify(token ,process.env.SECRET_TOKEN_JWT);

    const user = await User.findById({_id : id}).select("-password");

    if(!user) return  res.json({succeed : false , mess:"The user is not exist "})

        req.user = user ;

    //    res.json({succeed : true , mess : "The user is authorized"});

       next();
}

module.exports = requireAuth ;