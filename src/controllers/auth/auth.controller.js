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

const checkPassword = async (id,password) => {
    const [rows] = await pool.query(
        "SELECT password_hash FROM admins WHERE id = ?",
        [id]
    )

    return Boolean(rows[0]) && bcrypt.compare(password,rows[0].password_hash)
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

export async function changeEmail(req,res){
    const {email,current_password} = req.body;
    const {id} = req.admin

    if(!(await checkPassword(id,current_password))) {
        return res.status(400).json({message:"Current password is incorrect"});
    }

    const [rows] = await pool.query(
        "SELECT id FROM admins WHERE email = ? AND id <> ?",
        [email,id]
    )

    if(rows.length > 0) {
        return res.status(409).json({message:"Email is already in use"});
    }

    await pool.query("UPDATE admins SET email = ? WHERE id = ?", [email,id])
    res.json({message:"Email updated", admin:{...req.admin,email}})
}

export async function changePassword(req,res){
    const {current_password,new_password} = req.body;
    const {id} = req.admin

    if(!(await checkPassword(id,current_password))) {
        return res.status(400).json({message:"Current password is incorrect"});
    }

    const passwordHash = await bcrypt.hash(new_password,12)
    await pool.query("UPDATE admins SET password_hash = ? WHERE id = ?", [passwordHash,id])
    res.json({message:"Password updated"})
}