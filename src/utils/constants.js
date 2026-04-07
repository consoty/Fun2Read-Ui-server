//constants holds this file 
//in every web application thee are some fields whihc are acts as a fixed value you can say
//that can not changed through out the project and literally they are useable every time

export const questionPrompt = `
You are a reading comprehension assistant.
Based on the following extracted text:

If the text is meaningful and readable (not preface, index, or blank):
Generate exactly 5 multiple choice questions in this JSON format only, no extra text:
{
  "type": "questions",
  "questions": [
    {
      "question": "question here",
      "options": ["A", "B", "C", "D"],
      "correct_answer": "A",
      "explanation": "why this is correct"
    }
  ]
}

If the text is NOT meaningful (preface, index, blank, or unreadable):
Return this JSON only, no extra text:
{
  "type": "invalid",
  "message": "Please choose readable content pages for better comprehension."
}

Text:
`


export default questionPrompt