import multer from "multer"
import apiError from "../utils/api-error.js"
import apiResponse from "../utils/api-response.js"
import asyncHandler from "../utils/async-handlers.js"
import userbooks from "../models/book-uploaded.js"

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'Uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname)
  }
})

// const upload = multer({ storage: storage })



const filefilter=async (req,file,cb) => {
if(file.mimetype==="application/pdf")
{   
    let originalname=file.originalname;
    try {
      let isfilexist=await userbooks.findOne(
        {
          bookName:originalname,
          owner:req.user._id
        }
      )
      if(isfilexist)
      {
         cb(new Error("file already exist upload something else"),false)
      }else{
            cb(null,true)
      }
    } catch (error) {
      throw new apiError(404,"file cheking has problems")
    }
}
else{
    cb(new Error('only pdf files are allowed'),false)
}
}

let upload=multer({storage:storage,fileFilter:filefilter})

let fileMiddleware=asyncHandler(
    async (req,res,next) => {
        try {
         let returned=await upload.single('bookpdf')
         returned(req,res,next)
        //  return next()
        } catch (error) {
            throw new apiError(405,error)
        }
    }
)

export default fileMiddleware