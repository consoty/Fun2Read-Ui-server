import {Router} from "express"
import dashBoard from "../controllers/dashboard-controller.js"
import authMiddlware from "../middleware/auth-middlware.js"

const dashBoardRouter=Router()

dashBoardRouter.route("/me").get(authMiddlware,dashBoard)

export default dashBoardRouter