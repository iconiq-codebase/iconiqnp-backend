import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import {pool} from "../../config/db.js"

const cookieOptions = {
    httpOnly:true,
    secure: process.env.NODE_ENV === "production",
    sameSite:"lax"
}

const toAdmin = (row) => {
    const permissions = typeof row.permissions === "string"
        ? JSON.parse(row.permissions)
        : row.permissions

    return {
        id:row.id,
        name:row.name,
        email:row.email,
        is_super:Boolean(row.is_super),
        permissions:permissions || {},
    }
}

export async function login(req,res){
    const {email,password} = req.body;

    const [rows] = await pool.query(
        "SELECT id,name,email,password_hash,is_super,permissions FROM admins WHERE email = ?",
        [email]
    )

    const admin = rows[0]
    const valid = admin && (await bcrypt.compare(password,admin.password_hash))

    if(!valid) {
        return res.status(401).json({message:"Invalid email or password!!"});
    }

    const token = jwt.sign(
        {id:admin.id},
        process.env.JWT_SECRET,
        {expiresIn: process.env.JWT_EXPIRES_IN || "1d"}
    )

    res.cookie("token", token, {...cookieOptions, maxAge:24 * 60 * 60 * 1000})
    res.json({admin:toAdmin(admin)})
}

export function me(req,res){
    res.json({admin:req.admin});
}

export function logout(req,res){
    res.clearCookie("token",cookieOptions);
    res.json({message:"Logged Out"});
}