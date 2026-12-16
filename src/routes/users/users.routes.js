import { Router } from "express"
import {validate} from "../../middleware/validate.js"
import {requireAuth,requireSuper} from "../../middleware/auth.js"
import {listUsers,getUser,createUser,updateUser,deleteUser} from "../../controllers/users/users.controller.js"
import {createUserSchema,updateUserSchema} from "../../validators/users/users.validators.js"

const router = Router()

router.use(requireAuth,requireSuper)

router.get("/",listUsers)
router.get("/:id",getUser)
router.post("/",validate(createUserSchema),createUser)
router.put("/:id",validate(updateUserSchema),updateUser)
router.delete("/:id",deleteUser)

export default router;