import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import {pool} from "../../config/db.js"


//how the browser handles the authentication cookie
const cookieOptions = {
    httpOnly:true,
    secure: process.env.NODE_ENV === "production",
    sameSite:"lax"
}

export async function login(req,res){
    const {email,password} = req.body;

    const [rows] = await pool.query(
        "SELECT id,name,email,password_hash from admins WHERE email = ?",
        [email]
    )

    const admin = rows[0]
    const valid = admin && (await bcrypt.compare(password,admin.password_hash))

    if(!valid) {
        return res.status(401).json({message:"Invalid email or password!!"});
    }

    //generate the jwt (authentication token)
    const token = jwt.sign(
        {id:admin.id},
        process.env.JWT_SECRET,
        {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    })

    res.cookie("token", token, {...cookieOptions, maxAge:24 * 60 * 60 * 1000}) //stores the token in a cookie
    res.json({admin:{id:admin.id, name:admin.name, email:admin.email}}) // backend sending administrator information to the frontend
}

export async function me(req,res){
    const [rows] = await pool.query(
        "SELECT id, name, email FROM admins WHERE id=?",
        [req.adminId]
    )
    if (rows.length === 0){
        return res.status(401).json({message:"Not authenticated"})
    }
    res.json({admin:rows[0]});
}

export function logout(req,res){
    res.clearCookie("token",cookieOptions);
    res.json({message:"Logged Out"});
}

