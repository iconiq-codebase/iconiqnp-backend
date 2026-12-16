import bcrypt from "bcryptjs";
import {pool} from "../../config/db.js"

const toUser = (row) => ({
    ...row,
    permissions:(typeof row.permissions === "string"
        ? JSON.parse(row.permissions)
        : row.permissions) || {},
})

const duplicateEmail = (res) =>
    res.status(409).json({message:"A user with this email already exists"})

const notFound = (res) =>
    res.status(404).json({message:"User not found"})

export async function listUsers(req,res){
    const [rows] = await pool.query(
        "SELECT id,name,email,permissions FROM admins WHERE is_super = 0 ORDER BY id DESC"
    )
    res.json({users:rows.map(toUser)})
}

export async function getUser(req,res){
    const [rows] = await pool.query(
        "SELECT id,name,email,permissions FROM admins WHERE id = ? AND is_super = 0",
        [req.params.id]
    )
    if(rows.length === 0) return notFound(res)
    res.json({user:toUser(rows[0])})
}

export async function createUser(req,res){
    const {name,email,password,permissions} = req.body
    const passwordHash = await bcrypt.hash(password,12)

    try{
        const [result] = await pool.query(
            "INSERT INTO admins (name,email,password_hash,permissions) VALUES (?,?,?,?)",
            [name,email,passwordHash,JSON.stringify(permissions)]
        )
        res.status(201).json({user:{id:result.insertId,name,email,permissions}})
    }catch(error){
        if(error.code === "ER_DUP_ENTRY") return duplicateEmail(res)
        throw error
    }
}

export async function updateUser(req,res){
    const {name,email,password,permissions} = req.body
    const passwordHash = password ? await bcrypt.hash(password,12) : null

    try{
        const [result] = await pool.query(
            "UPDATE admins SET name = ?, email = ?, permissions = ?, password_hash = COALESCE(?,password_hash) WHERE id = ? AND is_super = 0",
            [name,email,JSON.stringify(permissions),passwordHash,req.params.id]
        )
        if(result.affectedRows === 0) return notFound(res)
        res.json({user:{id:Number(req.params.id),name,email,permissions}})
    }catch(error){
        if(error.code === "ER_DUP_ENTRY") return duplicateEmail(res)
        throw error
    }
}

export async function deleteUser(req,res){
    const [result] = await pool.query(
        "DELETE FROM admins WHERE id = ? AND is_super = 0",
        [req.params.id]
    )
    if(result.affectedRows === 0) return notFound(res)
    res.json({message:"User deleted"})
}