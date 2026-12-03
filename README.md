# QuizQuest - Interactive Trivia Challenge

## Course Information

- **Course:** COM4381 - Web Services Technologies
- **Assignment:** Project 1 - Consuming RESTful Web Service APIs

## Group Members

| Student Name | Student ID |
|---|---|
| Shahd Assi | 1230652 |
| Habeeb Ali Ahma | 1231086 |
| Shaymaa Elayan | 1232590 |

## Project Description

QuizQuest is an interactive web application that allows users to test their knowledge through two quiz modes using RESTful APIs:

- **General Questions:** Retrieves multiple-choice questions from Open Trivia Database based on the selected category, difficulty, and number of questions.
- **Guess the Flag:** Retrieves country names and flag images from Countries.dev and generates multiple-choice questions locally.

Users can choose a quiz type, answer questions, receive immediate feedback, view their final score, and restart the quiz.

## APIs Used

| API | Endpoint | Method | Format |
|---|---|---|---|
| Open Trivia Database | https://opentdb.com/api.php | GET | JSON |
| Countries.dev | https://countries.dev/countries | GET | JSON |

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- REST APIs and JSON

## Team Contributions

All three members contributed to the development of `script.js`.

### Shahd Assi

- Developed the HTML structure and welcome screen (`index.html`).
- Implemented category search and filtering (`filterCategories()`).
- Implemented quiz type selection (`changeMode()` and `selectQuizType()`).

### Habeeb Ali Ahma

- Integrated both REST APIs using Fetch API (`startQuiz()`).
- Implemented JSON response processing and API error handling.
- Developed flag question generation (`createFlagQuestions()`).
- Implemented country filtering to exclude Israel from the flag quiz.

### Shaymaa Elayan

- Developed the CSS styling and interface design (`style.css`).
- Implemented answer randomization (`shuffle()`).
- Implemented question presentation (`showQuestion()`).
- Implemented answer validation and scoring (`checkAnswer()`).
- Implemented quiz progression and final results (`nextQuestion()`).

## How to Run

### Requirements

- A modern web browser.
- An internet connection.
- Visual Studio Code with Live Server (recommended).

No external libraries, npm packages, backend server, or database are required.

### Steps

1. Download or clone the GitHub repository.
2. Open the `assignment1` folder in Visual Studio Code.
3. Right-click `index.html` and select **Open with Live Server**.
4. Select a quiz type and configure the quiz settings.
5. Click **Start Quiz** and answer the questions.
6. View the final score or click **Play Again** to restart.
