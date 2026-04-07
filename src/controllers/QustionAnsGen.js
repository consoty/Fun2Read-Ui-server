import readPDFRange from "../utils/pdfContentreading.js";
import { configDotenv } from "dotenv";
import apiError from "../utils/api-error.js";
import apiResponse from "../utils/api-response.js";
import asyncHandler from "../utils/async-handlers.js";
// import { GoogleGenerativeAI } from "@google/generative-ai";
import { GoogleGenAI } from "@google/genai";
import questionPrompt from "../utils/constants.js";
import quizes from "../models/Quiz.js";

const genai=new GoogleGenAI(
    
      {
         apiKey:process.env.GEMINI_API_KEY
      }    


)
let path="/home/deepak/Desktop/BackendProjectCamp/Uploads/END Practical.pdf"


// async function test(params) {
//        let extractedtext
//        let startpage=1
//        let endpage=2
//         try {
//             extractedtext=await readPDFRange(path,startpage,endpage)
            
//         } catch (error) {
//             console.log(error);
            
//         }
//         console.log(extractedtext);
//          let finalprompt=questionPrompt+extractedtext
//          const result=await genai.models.generateContent(
//             {
//                 model:"gemini-1.5-flash",
//                 contents:finalprompt
//             }
//          )
//         const response=result.text
//         const json=JSON.parse(response)
//         console.log(json)
// }

// test()


let QuestionAnswerGen=asyncHandler(
    async (req,res,next) => {
        let {folder,startpage,endpage}=req.body
        let pathsystem="/home/deepak/Desktop/BackendProjectCamp/"
        let finalpath=pathsystem+folder
        console.log("final path",finalpath)
        console.log(startpage)
        console.log(endpage)
        startpage=parseInt(startpage)
        endpage=parseInt(endpage)
       let extractedtext
    //    let startpage=10
    //    let endpage=12
            extractedtext=await readPDFRange(finalpath,startpage,endpage)
         console.log("extracted text here",extractedtext)
         let finalprompt=questionPrompt+extractedtext
         const result=await genai.models.generateContent(
            {
                model:"gemini-2.5-flash",
                contents:finalprompt
            }
         )
        const response=result.text
        let correctedFormat=response.slice(response.indexOf("n")+1,response.length-3)
        const json=JSON.parse(correctedFormat)
        // console.log(json)
        let questionsArray=json["questions"]
        console.log(questionsArray)
        let quiz=await quizes.create(
            {
                questions:questionsArray,
                score:0,
                userAnswers:[],
            }
        )
        // res.status(200).json(
        //     new apiResponse(200,"json data is on the way",{
        //         data:json
        //     })
        // )
        let quizinfo={
            quizid:quiz._id,
            questions:quiz.questions
        }
        res.status(200).json(
            new apiResponse(200,"json data is on the way",{
                data:quizinfo
            })
        )
    }
)

export default QuestionAnswerGen