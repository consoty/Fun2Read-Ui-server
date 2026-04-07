import asyncHandler from "../utils/async-handlers.js";
import apiError from "../utils/api-error.js";
import apiResponse from "../utils/api-response.js";
import User from "../models/user-model.js";
import emailContentBodyGenWithUrl from "../utils/emailContentGenertionFunction.js";
import sendEmail from "../utils/sendEmailUtility.js";
import jwt from "jsonwebtoken"
import crypto from "crypto"

let dashBoard=asyncHandler(
    async function (req,res,next) {
        res.status(201).json(
            new apiResponse(201,"you are allowed to dashboard",{
                status:true
            })
        )
    }
)

export default dashBoard