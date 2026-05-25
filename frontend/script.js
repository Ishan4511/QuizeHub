// API Configuration
const API_BASE = window.location.origin + '/api';

// Fallback questions for guest mode when backend is unavailable
const fallbackQuestions = [
    { question: "What is the SI unit of force?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1, explanation: "The SI unit of force is Newton (N), named after Sir Isaac Newton." },
    { question: "The acceleration due to gravity on Earth is approximately:", options: ["9.8 m/s\u00B2", "10 m/s", "9.8 m/s", "10 km/s\u00B2"], answer: 0, explanation: "The acceleration due to gravity on Earth is approximately 9.8 m/s\u00B2." },
    { question: "Which law states that 'For every action, there is an equal and opposite reaction'?", options: ["First law of motion", "Second law of motion", "Third law of motion", "Law of gravitation"], answer: 2, explanation: "Newton's Third Law of Motion states that for every action, there is an equal and opposite reaction." },
    { question: "What is the formula for calculating work done?", options: ["Force \u00D7 Distance", "Mass \u00D7 Velocity", "Force \u00D7 Time", "Mass \u00D7 Acceleration"], answer: 0, explanation: "Work = Force \u00D7 Distance (W = F \u00D7 d), when force is applied in the direction of displacement." },
    { question: "The SI unit of energy is:", options: ["Newton", "Watt", "Joule", "Pascal"], answer: 2, explanation: "The SI unit of energy is Joule (J), which equals one Newton-meter." },
    { question: "Sound travels fastest in:", options: ["Vacuum", "Air", "Water", "Solids"], answer: 3, explanation: "Sound travels fastest in solids because particles are closely packed, allowing vibrations to transfer quickly." },
    { question: "The formula for kinetic energy is:", options: ["mgh", "\u00BDmv\u00B2", "mv", "F \u00D7 d"], answer: 1, explanation: "Kinetic Energy = \u00BD \u00D7 mass \u00D7 velocity\u00B2 (KE = \u00BDmv\u00B2)" },
    { question: "What is the SI unit of power?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 2, explanation: "The SI unit of power is Watt (W), which equals one Joule per second." },
    { question: "The formula for calculating momentum is:", options: ["Mass \u00D7 Velocity", "Force \u00D7 Time", "Mass \u00D7 Acceleration", "Force \u00D7 Distance"], answer: 0, explanation: "Momentum = Mass \u00D7 Velocity (p = mv)" },
    { question: "Which of the following is a scalar quantity?", options: ["Force", "Velocity", "Displacement", "Speed"], answer: 3, explanation: "Speed is a scalar quantity (has only magnitude), while force, velocity, and displacement are vector quantities." },
    { question: "The law of conservation of energy states that:", options: ["Energy can be created", "Energy can be destroyed", "Energy can neither be created nor destroyed", "Energy always increases"], answer: 2, explanation: "The law of conservation of energy states that energy can neither be created nor destroyed, only transformed from one form to another." },
    { question: "What is the frequency of sound that humans can hear?", options: ["0-20 Hz", "20-20,000 Hz", "20,000-40,000 Hz", "Above 40,000 Hz"], answer: 1, explanation: "Humans can hear sounds in the frequency range of 20 Hz to 20,000 Hz (20 kHz)." },
    { question: "The potential energy of an object depends on:", options: ["Its mass only", "Its height only", "Its mass, height, and gravity", "Its velocity"], answer: 2, explanation: "Potential Energy = mass \u00D7 gravity \u00D7 height (PE = mgh)" },
    { question: "What is the speed of light in vacuum?", options: ["3 \u00D7 10\u2078 m/s", "3 \u00D7 10\u2076 m/s", "3 \u00D7 10\u2075 m/s", "3 \u00D7 10\u2077 m/s"], answer: 0, explanation: "The speed of light in vacuum is approximately 3 \u00D7 10\u2078 m/s (300,000 km/s)." },
    { question: "According to Newton's second law, F = ma. What does 'a' represent?", options: ["Area", "Acceleration", "Amplitude", "Angle"], answer: 1, explanation: "In F = ma, 'a' represents acceleration. Force equals mass times acceleration." },
    { question: "What is the SI unit of pressure?", options: ["Newton", "Joule", "Pascal", "Watt"], answer: 2, explanation: "The SI unit of pressure is Pascal (Pa), which equals one Newton per square meter." },
    { question: "The wavelength of visible light ranges from:", options: ["400-700 nm", "100-400 nm", "700-1000 nm", "1-100 nm"], answer: 0, explanation: "Visible light has wavelengths ranging from approximately 400 nm (violet) to 700 nm (red)." },
    { question: "What type of energy does a compressed spring possess?", options: ["Kinetic energy", "Potential energy", "Thermal energy", "Chemical energy"], answer: 1, explanation: "A compressed spring possesses elastic potential energy, which is stored due to its deformation." },
    { question: "The SI unit of electric current is:", options: ["Volt", "Ampere", "Ohm", "Coulomb"], answer: 1, explanation: "The SI unit of electric current is Ampere (A), named after Andr\u00E9-Marie Amp\u00E8re." },
    { question: "What is the principle behind hydraulic machines?", options: ["Archimedes' principle", "Pascal's law", "Bernoulli's principle", "Newton's law"], answer: 1, explanation: "Hydraulic machines work on Pascal's law, which states that pressure applied to a confined fluid is transmitted equally in all directions." }
];

// App State
let currentUser = null;
let authToken = null;
let isGuest = false;
let currentQuestionIndex = 0;
let score = 0;
let quizQuestions = [];
let quizSessionId = null;
let userAnswers = [];
let wrongAnswers = [];
let startTime = 0;
let timerInterval;
let selectedAnswer = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    const savedToken = localStorage.getItem('quizehub_token');
    const savedUser = localStorage.getItem('quizehub_user');
    if (savedToken && savedUser) {
        authToken = savedToken;
        currentUser = JSON.parse(savedUser);
        showWelcomeScreen();
    }
    loadCategories();
});

// API helper
async function apiRequest(endpoint, method = 'GET', body = null) {
    const headers = { 'Content-Type': 'application/json' };
    if (authToken) headers['Authorization'] = `Bearer ${authToken}`;

    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);

    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'API request failed');
    }
    return data;
}

// Screen management
function hideAllScreens() {
    document.getElementById('authScreen').classList.remove('active');
    document.getElementById('welcomeScreen').classList.remove('active');
    document.getElementById('quizScreen').classList.remove('active');
    document.getElementById('resultScreen').classList.remove('active');
    document.getElementById('leaderboardScreen').classList.remove('active');
    document.getElementById('historyScreen').classList.remove('active');
}

function showWelcomeScreen() {
    hideAllScreens();
    document.getElementById('welcomeScreen').classList.add('active');

    if (currentUser && !isGuest) {
        document.getElementById('userInfo').style.display = 'flex';
        document.getElementById('usernameDisplay').textContent = `Welcome, ${currentUser.username}!`;
        document.getElementById('historyBtn').style.display = 'inline-block';
    } else if (isGuest) {
        document.getElementById('userInfo').style.display = 'flex';
        document.getElementById('usernameDisplay').textContent = 'Playing as Guest';
        document.getElementById('historyBtn').style.display = 'none';
    }
}

// Auth functions
function switchAuthTab(tab) {
    const tabs = document.querySelectorAll('.auth-tab');
    tabs.forEach(t => t.classList.remove('active'));

    if (tab === 'login') {
        tabs[0].classList.add('active');
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
    } else {
        tabs[1].classList.add('active');
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    }
}

async function loginUser() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const errorEl = document.getElementById('loginError');
    errorEl.textContent = '';

    if (!email || !password) {
        errorEl.textContent = 'Please fill in all fields';
        return;
    }

    try {
        const data = await apiRequest('/auth/login', 'POST', { email, password });
        authToken = data.token;
        currentUser = data.user;
        isGuest = false;
        localStorage.setItem('quizehub_token', authToken);
        localStorage.setItem('quizehub_user', JSON.stringify(currentUser));
        showWelcomeScreen();
    } catch (error) {
        errorEl.textContent = error.message;
    }
}

async function registerUser() {
    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const errorEl = document.getElementById('registerError');
    errorEl.textContent = '';

    if (!username || !email || !password) {
        errorEl.textContent = 'Please fill in all fields';
        return;
    }

    try {
        const data = await apiRequest('/auth/register', 'POST', { username, email, password });
        authToken = data.token;
        currentUser = data.user;
        isGuest = false;
        localStorage.setItem('quizehub_token', authToken);
        localStorage.setItem('quizehub_user', JSON.stringify(currentUser));
        showWelcomeScreen();
    } catch (error) {
        errorEl.textContent = error.message;
    }
}

function playAsGuest() {
    isGuest = true;
    currentUser = null;
    authToken = null;
    showWelcomeScreen();
}

function logout() {
    authToken = null;
    currentUser = null;
    isGuest = false;
    localStorage.removeItem('quizehub_token');
    localStorage.removeItem('quizehub_user');
    hideAllScreens();
    document.getElementById('authScreen').classList.add('active');
    document.getElementById('userInfo').style.display = 'none';
}

// Load categories from backend
async function loadCategories() {
    try {
        const data = await apiRequest('/questions/categories');
        const select = document.getElementById('categorySelect');
        if (data.categories && data.categories.length > 0) {
            select.innerHTML = '';
            data.categories.forEach(cat => {
                const option = document.createElement('option');
                option.value = cat;
                option.textContent = cat;
                select.appendChild(option);
            });
        }
    } catch (error) {
        // Keep default Physics category
    }
}

// Start Quiz
async function startQuiz() {
    const count = parseInt(document.getElementById('questionCount').value);
    const category = document.getElementById('categorySelect').value;

    currentQuestionIndex = 0;
    score = 0;
    wrongAnswers = [];
    userAnswers = [];
    quizSessionId = null;
    startTime = Date.now();

    if (!isGuest && authToken) {
        try {
            const data = await apiRequest('/quiz/start', 'POST', { count, category });
            quizSessionId = data.session.id;
            quizQuestions = data.questions;
        } catch (error) {
            // Fall back to fetching questions directly
            try {
                const data = await apiRequest(`/questions?count=${count}&category=${category}`);
                quizQuestions = data.questions;
            } catch (e) {
                useFallbackQuestions(count);
            }
        }
    } else {
        // Guest mode: try API first, then fallback
        try {
            const data = await apiRequest(`/questions?count=${count}&category=${category}`);
            quizQuestions = data.questions;
        } catch (error) {
            useFallbackQuestions(count);
        }
    }

    hideAllScreens();
    document.getElementById('quizScreen').classList.add('active');
    startTimer();
    loadQuestion();
}

function useFallbackQuestions(count) {
    const shuffled = [...fallbackQuestions].sort(() => Math.random() - 0.5);
    quizQuestions = shuffled.slice(0, count);
}

// Timer
function startTimer() {
    timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        document.getElementById('timer').textContent = `Time: ${elapsed}s`;
    }, 1000);
}

// Load Question
function loadQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    selectedAnswer = null;

    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';

    document.getElementById('questionNumber').textContent =
        `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

    document.getElementById('questionText').textContent = question.question;

    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = `${String.fromCharCode(65 + index)}) ${option}`;
        optionDiv.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionDiv);
    });

    document.getElementById('explanation').classList.remove('show');
    document.getElementById('nextBtn').style.display = 'none';
}

// Select Answer
function selectAnswer(index) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');

    options.forEach(opt => opt.classList.add('disabled'));

    if (index === question.answer) {
        options[index].classList.add('correct');
        score++;
    } else {
        options[index].classList.add('wrong');
        options[question.answer].classList.add('correct');
        wrongAnswers.push({
            question: question.question,
            yourAnswer: question.options[index],
            correctAnswer: question.options[question.answer],
            explanation: question.explanation
        });
    }

    userAnswers.push({
        questionId: question._id,
        selectedAnswer: index
    });

    document.getElementById('explanationText').textContent = question.explanation;
    document.getElementById('explanation').classList.add('show');
    document.getElementById('nextBtn').style.display = 'inline-block';
}

// Next Question
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Show Results
async function showResults() {
    clearInterval(timerInterval);

    const totalTime = Math.floor((Date.now() - startTime) / 1000);
    const percentage = (score / quizQuestions.length) * 100;

    // Submit to backend if logged in
    if (!isGuest && authToken && quizSessionId) {
        try {
            await apiRequest('/quiz/submit', 'POST', {
                sessionId: quizSessionId,
                answers: userAnswers,
                timeTaken: totalTime
            });
        } catch (error) {
            console.log('Could not save results to server');
        }
    }

    hideAllScreens();
    document.getElementById('resultScreen').classList.add('active');

    document.getElementById('scoreDisplay').textContent = `${score}/${quizQuestions.length}`;
    document.getElementById('correctCount').textContent = score;
    document.getElementById('wrongCount').textContent = quizQuestions.length - score;
    document.getElementById('totalTime').textContent = `${totalTime}s`;
    document.getElementById('percentage').textContent = `${percentage.toFixed(1)}%`;

    const gradeDisplay = document.getElementById('gradeDisplay');
    let grade, gradeClass;

    if (percentage >= 90) {
        grade = 'A+ Excellent!';
        gradeClass = 'excellent';
    } else if (percentage >= 80) {
        grade = 'A Very Good!';
        gradeClass = 'good';
    } else if (percentage >= 70) {
        grade = 'B Good!';
        gradeClass = 'good';
    } else if (percentage >= 60) {
        grade = 'C Fair!';
        gradeClass = 'fair';
    } else {
        grade = 'D Keep Practicing!';
        gradeClass = 'poor';
    }

    gradeDisplay.textContent = grade;
    gradeDisplay.className = 'grade ' + gradeClass;

    buildReviewSection();
}

// Build Review Section
function buildReviewSection() {
    const reviewSection = document.getElementById('reviewSection');
    reviewSection.innerHTML = '';
    reviewSection.style.display = 'none';

    if (wrongAnswers.length === 0) {
        reviewSection.innerHTML = '<h3 style="text-align: center; color: #51cf66;">Perfect Score! No wrong answers to review!</h3>';
        return;
    }

    const title = document.createElement('h3');
    title.textContent = 'Review of Incorrect Answers';
    title.style.marginBottom = '20px';
    title.style.textAlign = 'center';
    reviewSection.appendChild(title);

    wrongAnswers.forEach((item, index) => {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';

        reviewItem.innerHTML = `
            <div class="review-question">${index + 1}. ${item.question}</div>
            <div class="review-answers">
                <span class="review-answer wrong">Your answer: ${item.yourAnswer}</span>
                <span class="review-answer correct">Correct answer: ${item.correctAnswer}</span>
            </div>
            <div style="margin-top: 10px; color: #666;">
                <strong>Explanation:</strong> ${item.explanation}
            </div>
        `;

        reviewSection.appendChild(reviewItem);
    });
}

// Toggle Review
function toggleReview() {
    const reviewSection = document.getElementById('reviewSection');
    if (reviewSection.style.display === 'none') {
        reviewSection.style.display = 'block';
    } else {
        reviewSection.style.display = 'none';
    }
}

// Restart Quiz
function restartQuiz() {
    hideAllScreens();
    document.getElementById('welcomeScreen').classList.add('active');
}

// Leaderboard
async function showLeaderboard() {
    try {
        const data = await apiRequest('/quiz/leaderboard');
        const content = document.getElementById('leaderboardContent');

        if (!data.leaderboard || data.leaderboard.length === 0) {
            content.innerHTML = '<p style="text-align:center; color:#666;">No leaderboard data yet. Be the first to play!</p>';
        } else {
            let html = '<table class="leaderboard-table"><thead><tr><th>Rank</th><th>Username</th><th>Quizzes</th><th>Total Score</th><th>Avg %</th></tr></thead><tbody>';
            data.leaderboard.forEach(entry => {
                html += `<tr>
                    <td>${entry.rank}</td>
                    <td>${entry.username}</td>
                    <td>${entry.quizzesTaken}</td>
                    <td>${entry.totalScore}/${entry.totalQuestions}</td>
                    <td>${entry.avgPercentage}%</td>
                </tr>`;
            });
            html += '</tbody></table>';
            content.innerHTML = html;
        }

        hideAllScreens();
        document.getElementById('leaderboardScreen').classList.add('active');
    } catch (error) {
        alert('Could not load leaderboard. Server may be unavailable.');
    }
}

// History
async function showHistory() {
    if (isGuest || !authToken) return;

    try {
        const data = await apiRequest('/quiz/history');
        const content = document.getElementById('historyContent');

        if (!data.history || data.history.length === 0) {
            content.innerHTML = '<p style="text-align:center; color:#666;">No quiz history yet. Take a quiz to see your results here!</p>';
        } else {
            let html = '<table class="leaderboard-table"><thead><tr><th>#</th><th>Category</th><th>Score</th><th>Grade</th><th>Time</th><th>Date</th></tr></thead><tbody>';
            data.history.forEach((session, i) => {
                const date = new Date(session.createdAt).toLocaleDateString();
                html += `<tr>
                    <td>${i + 1}</td>
                    <td>${session.category}</td>
                    <td>${session.score}/${session.totalQuestions}</td>
                    <td>${session.grade}</td>
                    <td>${session.timeTaken}s</td>
                    <td>${date}</td>
                </tr>`;
            });
            html += '</tbody></table>';
            content.innerHTML = html;
        }

        hideAllScreens();
        document.getElementById('historyScreen').classList.add('active');
    } catch (error) {
        alert('Could not load history.');
    }
}

function backToWelcome() {
    showWelcomeScreen();
}
