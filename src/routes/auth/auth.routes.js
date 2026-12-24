import { Router } from "express"
import rateLimit from "express-rate-limit"
import {validate} from "../../middleware/validate.js"
import {login,logout,me,changeEmail,changePassword} from "../../controllers/auth/auth.controller.js"
import {requireAuth} from "../../middleware/auth.js"
import {loginSchema,changeEmailSchema,changePasswordSchema} from "../../validators/auth/auth.validators.js"


const router = Router()

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit:10,
    message:{
        message:"Too many attempts, try again later"}
})

const accountLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit:10,
    message:{
        message:"Too many attempts, try again later"}
})

const superOnly = (req,res,next) => {
    if(!req.admin.is_super) {
        return res.status(403).json({message:"Only the super admin can do this"})
    }
    next()
}

router.post("/login",loginLimiter, validate(loginSchema),login)
router.post("/logout",logout)
router.get("/me",requireAuth, me)
router.patch("/email",accountLimiter,requireAuth,superOnly,validate(changeEmailSchema),changeEmail)
router.patch("/password",accountLimiter,requireAuth,superOnly,validate(changePasswordSchema),changePassword)

export default router;