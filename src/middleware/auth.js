import jwt from "jsonwebtoken"
import {pool} from "../config/db.js"

const actions = {
    GET:"view",
    HEAD:"view",
    POST:"create",
    PUT:"edit",
    PATCH:"edit",
    DELETE:"delete",
}

export const requireAuth = async (req,res,next) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({message:"Not authenticated"});
    }

    let payload
    try{
        payload = jwt.verify(token, process.env.JWT_SECRET);
    }catch{
        return res.status(401).json({message:"Invalid or expired session"})
    }

    try{
        const [rows] = await pool.query(
            "SELECT id,name,email,is_super,permissions FROM admins WHERE id = ?",
            [payload.id]
        )
        const admin = rows[0]

        if(!admin){
            return res.status(401).json({message:"Not authenticated"})
        }

        const permissions = typeof admin.permissions === "string"
            ? JSON.parse(admin.permissions)
            : admin.permissions

        req.adminId = admin.id
        req.admin = {
            id:admin.id,
            name:admin.name,
            email:admin.email,
            is_super:Boolean(admin.is_super),
            permissions:permissions || {},
        }
        next()
    }catch(error){
        next(error)
    }
}

export const requirePermission = (moduleName) => (req,res,next) => {
    const action = actions[req.method]

    if(req.admin.is_super || req.admin.permissions[moduleName]?.includes(action)){
        return next()
    }

    res.status(403).json({message:"You do not have permission to do this"})
}

export const requireSuper = (req,res,next) => {
    if(req.admin.is_super){
        return next()
    }

    res.status(403).json({message:"Only the super admin can do this"})
}