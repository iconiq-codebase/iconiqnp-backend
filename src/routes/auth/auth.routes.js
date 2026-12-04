import { Router } from "express"
import rateLimit from "express-rate-limit"
import {validate} from "../../middleware/validate.js"
import {login,logout,me} from "../../controllers/auth/auth.controller.js"
import {requireAuth} from "../../middleware/auth.js"
import {loginSchema} from "../../validators/auth/auth.validators.js"


const router = Router()

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit:10,
    message:{
        message:"Too many attempts, try again later"}
})

router.post("/login",loginLimiter, validate(loginSchema),login)
router.post("/logout",logout)
router.get("/me",requireAuth, me)

export default router;