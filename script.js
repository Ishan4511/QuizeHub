// Physics Questions Database
const questionsDatabase = [
    {
        question: "What is the SI unit of force?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        answer: 1,
        explanation: "The SI unit of force is Newton (N), named after Sir Isaac Newton."
    },
    {
        question: "The acceleration due to gravity on Earth is approximately:",
        options: ["9.8 m/s²", "10 m/s", "9.8 m/s", "10 km/s²"],
        answer: 0,
        explanation: "The acceleration due to gravity on Earth is approximately 9.8 m/s²."
    },
    {
        question: "Which law states that 'For every action, there is an equal and opposite reaction'?",
        options: ["First law of motion", "Second law of motion", "Third law of motion", "Law of gravitation"],
        answer: 2,
        explanation: "Newton's Third Law of Motion states that for every action, there is an equal and opposite reaction."
    },
    {
        question: "What is the formula for calculating work done?",
        options: ["Force × Distance", "Mass × Velocity", "Force × Time", "Mass × Acceleration"],
        answer: 0,
        explanation: "Work = Force × Distance (W = F × d), when force is applied in the direction of displacement."
    },
    {
        question: "The SI unit of energy is:",
        options: ["Newton", "Watt", "Joule", "Pascal"],
        answer: 2,
        explanation: "The SI unit of energy is Joule (J), which equals one Newton-meter."
    },
    {
        question: "Sound travels fastest in:",
        options: ["Vacuum", "Air", "Water", "Solids"],
        answer: 3,
        explanation: "Sound travels fastest in solids because particles are closely packed, allowing vibrations to transfer quickly."
    },
    {
        question: "The formula for kinetic energy is:",
        options: ["mgh", "½mv²", "mv", "F × d"],
        answer: 1,
        explanation: "Kinetic Energy = ½ × mass × velocity² (KE = ½mv²)"
    },
    {
        question: "What is the SI unit of power?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        answer: 2,
        explanation: "The SI unit of power is Watt (W), which equals one Joule per second."
    },
    {
        question: "The formula for calculating momentum is:",
        options: ["Mass × Velocity", "Force × Time", "Mass × Acceleration", "Force × Distance"],
        answer: 0,
        explanation: "Momentum = Mass × Velocity (p = mv)"
    },
    {
        question: "Which of the following is a scalar quantity?",
        options: ["Force", "Velocity", "Displacement", "Speed"],
        answer: 3,
        explanation: "Speed is a scalar quantity (has only magnitude), while force, velocity, and displacement are vector quantities."
    },
    {
        question: "The law of conservation of energy states that:",
        options: ["Energy can be created", "Energy can be destroyed", "Energy can neither be created nor destroyed", "Energy always increases"],
        answer: 2,
        explanation: "The law of conservation of energy states that energy can neither be created nor destroyed, only transformed from one form to another."
    },
    {
        question: "What is the frequency of sound that humans can hear?",
        options: ["0-20 Hz", "20-20,000 Hz", "20,000-40,000 Hz", "Above 40,000 Hz"],
        answer: 1,
        explanation: "Humans can hear sounds in the frequency range of 20 Hz to 20,000 Hz (20 kHz)."
    },
    {
        question: "The potential energy of an object depends on:",
        options: ["Its mass only", "Its height only", "Its mass, height, and gravity", "Its velocity"],
        answer: 2,
        explanation: "Potential Energy = mass × gravity × height (PE = mgh)"
    },
    {
        question: "What is the speed of light in vacuum?",
        options: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10⁵ m/s", "3 × 10⁷ m/s"],
        answer: 0,
        explanation: "The speed of light in vacuum is approximately 3 × 10⁸ m/s (300,000 km/s)."
    },
    {
        question: "According to Newton's second law, F = ma. What does 'a' represent?",
        options: ["Area", "Acceleration", "Amplitude", "Angle"],
        answer: 1,
        explanation: "In F = ma, 'a' represents acceleration. Force equals mass times acceleration."
    },
    {
        question: "What is the SI unit of pressure?",
        options: ["Newton", "Joule", "Pascal", "Watt"],
        answer: 2,
        explanation: "The SI unit of pressure is Pascal (Pa), which equals one Newton per square meter."
    },
    {
        question: "The wavelength of visible light ranges from:",
        options: ["400-700 nm", "100-400 nm", "700-1000 nm", "1-100 nm"],
        answer: 0,
        explanation: "Visible light has wavelengths ranging from approximately 400 nm (violet) to 700 nm (red)."
    },
    {
        question: "What type of energy does a compressed spring possess?",
        options: ["Kinetic energy", "Potential energy", "Thermal energy", "Chemical energy"],
        answer: 1,
        explanation: "A compressed spring possesses elastic potential energy, which is stored due to its deformation."
    },
    {
        question: "The SI unit of electric current is:",
        options: ["Volt", "Ampere", "Ohm", "Coulomb"],
        answer: 1,
        explanation: "The SI unit of electric current is Ampere (A), named after André-Marie Ampère."
    },
    {
        question: "What is the principle behind hydraulic machines?",
        options: ["Archimedes' principle", "Pascal's law", "Bernoulli's principle", "Newton's law"],
        answer: 1,
        explanation: "Hydraulic machines work on Pascal's law, which states that pressure applied to a confined fluid is transmitted equally in all directions."
    }
];

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let quizQuestions = [];
let wrongAnswers = [];
let startTime = 0;
let timerInterval;
let selectedAnswer = null;

// Start Quiz
function startQuiz() {
    const count = parseInt(document.getElementById('questionCount').value);
    
    // Shuffle and select questions
    const shuffled = [...questionsDatabase].sort(() => Math.random() - 0.5);
    quizQuestions = shuffled.slice(0, count);
    
    // Reset state
    currentQuestionIndex = 0;
    score = 0;
    wrongAnswers = [];
    startTime = Date.now();
    
    // Show quiz screen
    document.querySelector('.welcome-screen').classList.remove('active');
    document.querySelector('.quiz-screen').classList.add('active');
    
    // Start timer
    startTimer();
    
    // Load first question
    loadQuestion();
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
    
    // Update progress
    const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Update question number
    document.getElementById('questionNumber').textContent = 
        `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
    
    // Display question
    document.getElementById('questionText').textContent = question.question;
    
    // Display options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = `${String.fromCharCode(65 + index)}) ${option}`;
        optionDiv.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionDiv);
    });
    
    // Hide explanation and next button
    document.getElementById('explanation').classList.remove('show');
    document.getElementById('nextBtn').style.display = 'none';
}

// Select Answer
function selectAnswer(index) {
    if (selectedAnswer !== null) return; // Already answered
    
    selectedAnswer = index;
    const question = quizQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    
    // Disable all options
    options.forEach(opt => opt.classList.add('disabled'));
    
    // Mark selected answer
    if (index === question.answer) {
        options[index].classList.add('correct');
        score++;
    } else {
        options[index].classList.add('wrong');
        options[question.answer].classList.add('correct');
        
        // Store wrong answer
        wrongAnswers.push({
            question: question.question,
            yourAnswer: question.options[index],
            correctAnswer: question.options[question.answer],
            explanation: question.explanation
        });
    }
    
    // Show explanation
    document.getElementById('explanationText').textContent = question.explanation;
    document.getElementById('explanation').classList.add('show');
    
    // Show next button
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
function showResults() {
    clearInterval(timerInterval);
    
    const totalTime = Math.floor((Date.now() - startTime) / 1000);
    const percentage = (score / quizQuestions.length) * 100;
    
    // Hide quiz screen, show result screen
    document.querySelector('.quiz-screen').classList.remove('active');
    document.querySelector('.result-screen').classList.add('active');
    
    // Display score
    document.getElementById('scoreDisplay').textContent = `${score}/${quizQuestions.length}`;
    document.getElementById('correctCount').textContent = score;
    document.getElementById('wrongCount').textContent = quizQuestions.length - score;
    document.getElementById('totalTime').textContent = `${totalTime}s`;
    document.getElementById('percentage').textContent = `${percentage.toFixed(1)}%`;
    
    // Display grade
    const gradeDisplay = document.getElementById('gradeDisplay');
    let grade, gradeClass;
    
    if (percentage >= 90) {
        grade = 'A+ Excellent! 🌟';
        gradeClass = 'excellent';
    } else if (percentage >= 80) {
        grade = 'A Very Good! 👏';
        gradeClass = 'good';
    } else if (percentage >= 70) {
        grade = 'B Good! 👍';
        gradeClass = 'good';
    } else if (percentage >= 60) {
        grade = 'C Fair! 📚';
        gradeClass = 'fair';
    } else {
        grade = 'D Keep Practicing! 💪';
        gradeClass = 'poor';
    }
    
    gradeDisplay.textContent = grade;
    gradeDisplay.className = 'grade ' + gradeClass;
    
    // Build review section
    buildReviewSection();
}

// Build Review Section
function buildReviewSection() {
    const reviewSection = document.getElementById('reviewSection');
    reviewSection.innerHTML = '';
    reviewSection.style.display = 'none';
    
    if (wrongAnswers.length === 0) {
        reviewSection.innerHTML = '<h3 style="text-align: center; color: #51cf66;">🌟 Perfect Score! No wrong answers to review!</h3>';
        return;
    }
    
    const title = document.createElement('h3');
    title.textContent = '📝 Review of Incorrect Answers';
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
    document.querySelector('.result-screen').classList.remove('active');
    document.querySelector('.welcome-screen').classList.add('active');
}
