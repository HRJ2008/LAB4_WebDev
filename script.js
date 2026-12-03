"use strict";

// All quiz content lives in one collection so the game can grow without
// changing its quiz engine.
const quizQuestions = Object.freeze([
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyperlink Text Management Language"],
    answer: "a",
  },
  {
    question: "Which language is used to style web pages?",
    options: ["HTML", "Python", "CSS", "SQL"],
    answer: "c",
  },
  {
    question: "Which keyword declares a block-scoped constant?",
    options: ["var", "const", "let", "static"],
    answer: "b",
  },
  {
    question: "Which array method adds an item to the end?",
    options: ["pop()", "shift()", "unshift()", "push()"],
    answer: "d",
  },
  {
    question: "Which value represents an intentional absence of an object?",
    options: ["undefined", "false", "null", "0"],
    answer: "c",
  },
  {
    question: "Which loop is commonly used when the iteration count is known?",
    options: ["for loop", "while loop", "do-while loop", "switch"],
    answer: "a",
  },
  {
    question: "Which function asks the browser user for input?",
    options: ["alert()", "prompt()", "confirm()", "console.log()"],
    answer: "b",
  },
  {
    question: "Which method removes whitespace from both ends of a string?",
    options: ["slice()", "replace()", "trim()", "split()"],
    answer: "c",
  },
  {
    question: "Which operator checks both value and type equality?",
    options: ["=", "==", "!=", "==="],
    answer: "d",
  },
  {
    question: "Which data type stores true or false?",
    options: ["String", "Number", "Boolean", "Object"],
    answer: "c",
  },
]);

/** Normalize text so capitalization and surrounding spaces do not affect it. */
function normalizeAnswer(value) {
  return value.toLowerCase().trim();
}

/** Return a friendly performance message for the final result. */
function getPerformanceMessage(score, total) {
  const percentage = (score / total) * 100;

  if (percentage === 100) return "Perfect score - outstanding work!";
  if (percentage >= 80) return "Excellent work!";
  if (percentage >= 60) return "Good effort - keep practicing!";
  return "Keep learning and try again!";
}

/** Run the complete prompt-and-alert quiz. */
function runQuiz(questions = quizQuestions) {
  if (!Array.isArray(questions) || questions.length === 0) {
    alert("The quiz does not contain any questions yet.");
    return { score: 0, total: 0, cancelled: false };
  }

  let score = 0;

  for (let index = 0; index < questions.length; index += 1) {
    const currentQuestion = questions[index];
    const optionLabels = currentQuestion.options
      .map((option, optionIndex) => `${String.fromCharCode(65 + optionIndex)}. ${option}`)
      .join("\n");
    const userInput = prompt(
      `Question ${index + 1} of ${questions.length}\n\n${currentQuestion.question}\n\n${optionLabels}\n\nEnter A, B, C, or D:`,
    );

    // prompt() returns null when Cancel is selected, so handle it before using
    // string methods.
    if (userInput === null) {
      alert(`Quiz cancelled. Current score: ${score} out of ${index}.`);
      console.info("Quiz cancelled by the participant.");
      return { score, total: index, cancelled: true };
    }

    const normalizedInput = normalizeAnswer(userInput);
    const normalizedCorrectAnswer = normalizeAnswer(currentQuestion.answer);
    const correctOptionIndex = normalizedCorrectAnswer.charCodeAt(0) - 97;
    const correctOption = currentQuestion.options[correctOptionIndex];

    if (normalizedInput === normalizedCorrectAnswer) {
      score += 1;
      alert("Correct!");
    } else {
      alert(`Incorrect. The correct answer is ${currentQuestion.answer.toUpperCase()}. ${correctOption}`);
    }
  }

  const summary = `Final score: ${score} out of ${questions.length}.\n${getPerformanceMessage(score, questions.length)}`;
  alert(summary);
  console.log(summary.replace("\n", " "));

  return { score, total: questions.length, cancelled: false };
}

// The quiz does not start automatically. Open Inspect > Console and run:
// runQuiz()
window.runQuiz = runQuiz;
console.info("Prompt Quizzer is ready. Type runQuiz() to begin.");
