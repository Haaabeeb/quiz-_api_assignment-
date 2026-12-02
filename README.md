# QuizQuest - Interactive Trivia Challenge

## Course Information

- Course: COM4381 - Web Services Technologies
- Assignment: Project 1 - Consuming RESTful Web Service APIs

## Group Members

| Student Name   | Student ID |
|--------------  |------------|
| Shahd Assi     | 1230652    |
| Habeeb Ali Ahma| 1231086    |
| Shaymaa Elayan | 1232590    |

## Project Description

QuizQuest is an interactive web application that allows
users to test their knowledge in different categories.

The application consumes the Open Trivia Database REST API
to retrieve multiple-choice questions based on the selected
category, difficulty level, and number of questions.

Users can search categories, answer questions, receive
immediate feedback, and view their final score.

## API Information

- Service Provider: Open Trivia Database (OpenTDB)
- Base URL: https://opentdb.com
- Resource Path: /api.php
- HTTP Method: GET
- Response Format: JSON
- Authentication: Not required

### Example API Request

https://opentdb.com/api.php?amount=5&category=18&difficulty=easy&type=multiple

### Query Parameters

| Parameter  | Description                    |
|------------|--------------------------------|
| amount     | Number of questions            |
| category   | Category ID                    |
| difficulty | Easy, medium, or hard          |
| type       | Multiple-choice question type  |
| encode     | Response text encoding         |

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Fetch API
- REST API
- JSON

## Main Features

- Search and filter categories.
- Select from 24 question categories.
- Select difficulty level.
- Choose 5 or 10 questions.
- Retrieve questions dynamically from the REST API.
- Randomize answer choices.
- Validate user answers.
- Display correct and incorrect answers.
- Calculate and display the final score.
- Restart the quiz.
- Handle API and HTTP errors.

## Project Structure

assignment1/
    index.html
    style.css
    script.js
    README.md

## Team Contributions

### Shahd

- HTML structure and user interface.
- Category selection and search functionality.
- Category filtering using JavaScript.

### Habeeb

- REST API integration.
- HTTP GET requests using Fetch API.
- JSON response processing.
- API error handling and testing.

### Shaymaa

- CSS styling and interface design.
- Question and answer presentation.
- Answer randomization and validation.
- Score calculation and final results.

## How to Run

1. Download or clone the GitHub repository.
2. Open the assignment1 folder in Visual Studio Code.
3. Open index.html using Live Server.
4. Search or select a category.
5. Select the difficulty and number of questions.
6. Click Start Quiz.
7. Answer the questions and view the final score.

Note: An internet connection is required to retrieve
questions from the API.

## References

- Open Trivia Database:
  https://opentdb.com/

- API Documentation:
  https://opentdb.com/api_config.php

- Category IDs:
  https://opentdb.com/api_category.php

- Public APIs Repository:
  https://github.com/public-apis/public-apis
