import multer from "multer"
import asyncHandler from "../utils/async-handlers.js"
import apiError from "../utils/api-error.js"
import apiResponse from "../utils/api-response.js"
import userbooks from "../models/book-uploaded.js"

let uploadfilePathtodb=asyncHandler(
    async (req,res,next) => {
        console.log("request user",req.user._id)
        // extracting the things to save in database
        let {originalname,path}=req.file;
        let booktosave=await userbooks.create(
        {
            bookName:originalname,
            bookurl:path,
            owner:req.user._id
        }
        )
        await booktosave.save({validateBeforeSave:false})
        res.status(201).json(
            new apiResponse(
                200,"book uploaded successfully"
            )
        )
    }
)


let getAllpdfFiles=asyncHandler(
    async (req,res,next) => {
        let userBooks=await userbooks.find({owner:req.user._id}).select("-_id -owner -__v -createdAt -updatedAt")
        res.status(200).json( new apiResponse(
            200,
            "books fetched succesfully",userBooks
        )
        )
    }
)

export default uploadfilePathtodb
export {getAllpdfFiles}



//   file: {
//     fieldname: 'bookpdf',
//     originalname: 'END Practical.pdf',
//     encoding: '7bit',
//     mimetype: 'application/pdf',
//     destination: 'Uploads/',
//     filename: 'END Practical.pdf',
//     path: 'Uploads/END Practical.pdf',
//     size: 5512426
//   }