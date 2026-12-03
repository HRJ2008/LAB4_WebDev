"use strict";

// Standalone console submission for Lab 4.
const quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which language is used to style web pages?", answer: "css" },
  { question: "Which JavaScript keyword declares a constant?", answer: "const" },
  { question: "Which array method adds an item to the end?", answer: "push" },
  { question: "Which string method removes spaces from both ends?", answer: "trim" },
  { question: "Which function asks a browser user for input?", answer: "prompt" },
  { question: "Which operator checks value and type equality?", answer: "===" },
  { question: "What data type stores true or false?", answer: "boolean" },
];

function runQuiz() {
  let score = 0;

  for (let index = 0; index < quizQuestions.length; index += 1) {
    const currentQuestion = quizQuestions[index];
    const input = prompt(
      `Question ${index + 1} of ${quizQuestions.length}\n\n${currentQuestion.question}`,
    );

    if (input === null) {
      alert(`Quiz cancelled. Current score: ${score} out of ${index}.`);
      return;
    }

    const userAnswer = input.toLowerCase().trim();
    const correctAnswer = currentQuestion.answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      score += 1;
      alert("Correct!");
    } else {
      alert(`Incorrect. The correct answer is: ${currentQuestion.answer}`);
    }
  }

  alert(`Final score: ${score} out of ${quizQuestions.length}.`);
}

// Start the quiz manually from the browser console with: runQuiz()
