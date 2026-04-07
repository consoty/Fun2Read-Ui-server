import { Router } from "express";
import healthcheckController from "../controllers/healthcheck-controller.js";
import FileWriting from "../controllers/FileWriting-controller.js";

import rateLimit from "../middleware/rate-limit-token-bucket.js";
const healthrouter=Router()

healthrouter.route("/").get(rateLimit,healthcheckController)
healthrouter.route("/instagram").get(FileWriting)

export default healthrouter