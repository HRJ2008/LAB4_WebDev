# Prompt Quizzer

Prompt Quizzer is a browser-based JavaScript quiz that uses `prompt()` for
answers and `alert()` for immediate feedback. It demonstrates arrays, objects,
functions, a `for` loop, conditionals, score tracking, and string normalization.

## Run the project

1. Open a web browser and its developer console (`F12` or `Ctrl+Shift+I`).
2. Open `index.html` in the browser.
3. Type `runQuiz()` in the console and press Enter.
4. Answer all 10 multiple-choice questions using A, B, C, or D.

## Project files

- `script.js` contains the reusable question bank and complete quiz engine.
- `quiz.js` is a standalone console version that can be started by calling
  `runQuiz()`.

## Customize the questions

Add question objects to `quizQuestions` in `script.js`:

```js
{ question: "Your question?", answer: "your answer" }
```

Answers are compared after `toLowerCase()` and `trim()`, so capitalization and
extra spaces do not affect scoring.
