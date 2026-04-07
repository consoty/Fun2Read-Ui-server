import xssTestController from "../controllers/xss-test.js";
import { Router} from "express";

const xssRouter=Router()

xssRouter.route("/").get(xssTestController)

export default xssRouter