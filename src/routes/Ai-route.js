import { Router } from "express";
import QuestionAnswerGen from "../controllers/QustionAnsGen.js";
import submitQuiz from "../controllers/quiz-submit.js";
import { getAllQuizzes } from "../controllers/quiz-submit.js";
import authMiddlware from "../middleware/auth-middlware.js";

const AiRouter=Router()
AiRouter.route("/ai").post(authMiddlware,QuestionAnswerGen)
AiRouter.route("/submit").post(authMiddlware,submitQuiz)
AiRouter.route("/getallquiz").get(authMiddlware,getAllQuizzes)
export default AiRouter