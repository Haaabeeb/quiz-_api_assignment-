let questions = [];
let currentIndex = 0;
let score = 0;

let mode = document.getElementById("mode");
let categorySelect = document.getElementById("category");
let startButton = document.getElementById("startButton");
let message = document.getElementById("message");

let categories = Array.from(categorySelect.options);

function filterCategories() {
    let search = document.getElementById("categorySearch").value.toLowerCase().trim();
    let selected = categorySelect.value;
    categorySelect.innerHTML = "";

    for (let category of categories) {
        if (category.textContent.toLowerCase().includes(search)) {
            categorySelect.appendChild(category);
        }
    }
    if (categorySelect.querySelector(`option[value="${selected}"]`)) {
        categorySelect.value = selected;
    }

    let count = categorySelect.options.length;
    document.getElementById("filterMessage").textContent =
        count ? count + " categories found" : "No matching categories.";
    categorySelect.disabled = count === 0;
    startButton.disabled = count === 0;
}

function changeMode() {
    let flags = mode.value === "flags";
    document.getElementById("triviaSettings").hidden = flags;
    startButton.disabled = !flags && categorySelect.options.length === 0;
    message.textContent = "";
}

function startQuiz() {
    let flags = mode.value === "flags";
    let amount = Number(document.getElementById("amount").value);
    let category = categorySelect.value;
    let difficulty = document.getElementById("difficulty").value;
    let controls = document.querySelectorAll("#setup input, #setup select, #startButton");

    if (!flags && !category) return;

    let url = "https://countries.dev/countries?fields=name,alpha2Code,flags";
    if (!flags) {
        url = `https://opentdb.com/api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=multiple&encode=url3986`;
    }

    for (let control of controls) control.disabled = true;
    message.textContent = "Loading questions...";

    fetch(url, { method: "GET" })
        .then(function (response) {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return response.json();
        })
        .then(function (data) {
            if (flags) {
                questions = createFlagQuestions(data, amount);
            } else {
                if (data.response_code !== 0 || !data.results.length) {
                    throw new Error("Questions unavailable");
                }
                questions = data.results.map(function (q) {
                    return {
                        question: decodeURIComponent(q.question),
                        correct_answer: decodeURIComponent(q.correct_answer),
                        incorrect_answers: q.incorrect_answers.map(decodeURIComponent)
                    };
                });
            }
            currentIndex = 0;
            score = 0;
            message.textContent = "";
            document.getElementById("setup").hidden = true;
            document.getElementById("quiz").hidden = false;
            showQuestion();
        })
        .catch(function (error) {
            for (let control of controls) control.disabled = false;
            categorySelect.disabled = categorySelect.options.length === 0;
            changeMode();
            message.textContent = "Could not load questions. Please try again.";
            console.log(error);
        });
}

function shuffle(items) {
    for (let i = items.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = items[i];
        items[i] = items[j];
        items[j] = temp;
    }
}

function createFlagQuestions(data, amount) {
    let countries = [];
    for (let country of data) {
        if (country.name && country.flags && country.flags.svg &&
            !countries.some(function (item) {
                return item.name === country.name || item.flags.svg === country.flags.svg;
            })) {
            countries.push(country);
        }
    }
    if (countries.length < Math.max(amount, 4)) {
        throw new Error("Not enough countries");
    }

    shuffle(countries);
    let result = [];
    for (let i = 0; i < amount; i++) {
        let country = countries[i];
        let others = countries.filter(function (item) {
            return item.name !== country.name;
        });
        shuffle(others);
        result.push({
            question: "Which country does this flag belong to?",
            flag: country.flags.svg,
            correct_answer: country.name,
            incorrect_answers: [others[0].name, others[1].name, others[2].name]
        });
    }
    return result;
}

function showQuestion() {
    let q = questions[currentIndex];
    document.getElementById("progress").textContent =
        `Question ${currentIndex + 1} of ${questions.length}`;
    document.getElementById("question").textContent = q.question;
    document.getElementById("feedback").textContent = "";
    document.getElementById("next").hidden = true;

    let flag = document.getElementById("flag");
    flag.hidden = !q.flag;
    if (q.flag) flag.src = q.flag;
    else flag.removeAttribute("src");

    let answers = q.incorrect_answers.concat(q.correct_answer);
    shuffle(answers);
    let container = document.getElementById("answers");
    container.innerHTML = "";

    for (let answer of answers) {
        let button = document.createElement("button");
        button.textContent = answer;
        button.value = answer;
        button.onclick = function () {
            checkAnswer(answer, button);
        };
        container.appendChild(button);
    }
}

function checkAnswer(answer, button) {
    let correct = questions[currentIndex].correct_answer;
    let feedback = document.getElementById("feedback");

    if (answer === correct) {
        score++;
        feedback.textContent = "Correct Answer!";
        feedback.style.color = "green";
    } else {
        button.classList.add("wrong");
        feedback.textContent = "Correct answer: " + correct;
        feedback.style.color = "red";
    }

    let buttons = document.querySelectorAll("#answers button");
    for (let btn of buttons) {
        btn.disabled = true;
        if (btn.value === correct) btn.classList.add("correct");
    }
    document.getElementById("next").hidden = false;
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        document.getElementById("quiz").hidden = true;
        document.getElementById("result").hidden = false;
        document.getElementById("score").textContent = `${score} / ${questions.length}`;
    }
}
