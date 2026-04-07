// POST /api/v1/quiz/submit
import quizes from "../models/Quiz.js";

export const submitQuiz = async (req, res) => {
  try {
    const { userans, quizid } = req.body;

    // 1. quiz find karo
    const quiz = await quizes.findById(quizid);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found"
      });
    }

    // 2. score calculate karo
    let score = 0;
    console.log("hellosdsfsdfdfsdfsdfdsfsdfddd")
    console.log("userans",userans);

    let questionarr=quiz.questions
    questionarr.forEach(
        (item,i) => {
            console.log(item["correct_answer"])
        }
    )

    quiz.questions.forEach((q, i) => {
      if (q.correct_answer === userans[i]) {
        console.log("teststetstestsst",userans)
        console.log(score)
        score++;
      }
    });

    // 3. update karo
    quiz.userAnswers = userans;
    quiz.score = score;

    await quiz.save({validateBeforeSave:false});

    // 4. response bhejo
    res.status(200).json({
      message: "Quiz submitted successfully",
      score: score,
      total: quiz.questions.length,
      questions: quiz.questions,
      userAnswers: userans
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error"
    });
  }
};

// GET /api/v1/quiz/all

const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await quizes.find().sort({ createdAt: -1 });

    res.status(200).json({
      data: quizzes
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching quizzes"
    });
  }
};

export {getAllQuizzes}

export default submitQuiz