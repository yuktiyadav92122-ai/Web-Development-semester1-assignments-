// -------------------------------------
// 1. Quiz Questions Array
// -------------------------------------
const quizQuestions = [
    { question: "how many colors are there in a rainbow", answer: "seven" },
    { question: "What does HTML stand for?", answer: "hypertext markup language" },
    { question: "What is 5 + 7?", answer: "12" },
    { question: "name the earth's natural satellite?", answer: "moon" },
    { question: "What is the largest ocean on the earth?", answer: "Pacific ocean" }
];


// -------------------------------------
// 2. Function to Run the Quiz
// -------------------------------------
function runQuiz() {

    // 3. Score Initialization
    let score = 0;

    // 4. Loop Through All Questions
    for (let i = 0; i < quizQuestions.length; i++) {
        const currentQuestion = quizQuestions[i];

        // 5. Prompt for User Input
        let userAnswer = prompt(currentQuestion.question);

        // If user clicks Cancel
        if (userAnswer === null) {
            alert("Quiz cancelled.");
            return;
        }

        // 6. Normalize Input
        userAnswer = userAnswer.toLowerCase().trim();

        // 7. Check the Answer
        if (userAnswer === currentQuestion.answer) {
            score++;

            // 8. Provide Immediate Feedback
            alert("Correct! ✅");
        } else {
            alert(`Incorrect ❌\nThe correct answer is: ${currentQuestion.answer}`);
        }
    }

    // 9. Display the Final Score
    alert(`Quiz Complete!\nYour final score is ${score} / ${quizQuestions.length}`);
}


// -------------------------------------
// 10. Run the Quiz in the Browser Console
// -------------------------------------
// Type runQuiz() in the console to start the quiz.