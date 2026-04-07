import fileMiddleware from "../middleware/filemiddleware.js";
import uploadfilePathtodb from "../controllers/uploadfilepath.js";
import {Router} from "express"
import { getAllpdfFiles } from "../controllers/uploadfilepath.js";
import authMiddlware from "../middleware/auth-middlware.js";

const fileRouter=Router()

fileRouter.route('/uploadpdf').post(authMiddlware,fileMiddleware,uploadfilePathtodb)
fileRouter.route('/getpdf').get(authMiddlware,getAllpdfFiles)


export default fileRouter   