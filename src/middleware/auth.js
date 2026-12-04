import jwt from "jsonwebtoken"

export const requireAuth = (req,res,next) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({message:"Not authenticated"});
    }
    try{
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.adminId = payload.id;
        next()
    }catch{
        res.status(401).json({message:"Invalid or expired session"})
    }
}