// ============================================
// QUIZ DATA - College History & Courses
// ============================================
const quizData = [
    {
        question: "In which year was our college established?",
        options: ["1995", "2001", "2008", "2015"],
        correct: 1,
        explanation: "The college was established in 2001 with a vision to provide quality education in engineering and technology."
    },
    {
        question: "Who was the founding principal of the college?",
        options: ["Dr. Rajesh Kumar", "Dr. Priya Sharma", "Dr. Amit Patel", "Dr. Sunita Verma"],
        correct: 2,
        explanation: "Dr. Amit Patel served as the founding principal and laid the foundation for academic excellence."
    },
    {
        question: "Which department was the first to be established in the college?",
        options: ["Computer Science", "Mechanical Engineering", "Electronics & Communication", "Civil Engineering"],
        correct: 0,
        explanation: "Computer Science was the first department, starting with an intake of 60 students."
    },
    {
        question: "What is the total campus area of the college?",
        options: ["10 acres", "25 acres", "40 acres", "55 acres"],
        correct: 2,
        explanation: "The college campus sprawls across 40 acres, providing ample space for academic and extracurricular activities."
    },
    {
        question: "Which course is NOT offered by the college?",
        options: ["B.Tech in AI & ML", "MBA", "B.Arch", "M.Tech in Data Science"],
        correct: 2,
        explanation: "B.Arch (Bachelor of Architecture) is not offered. The college focuses on engineering and management programs."
    },
    {
        question: "What is the duration of the B.Tech program?",
        options: ["3 years", "4 years", "5 years", "6 years"],
        correct: 1,
        explanation: "The B.Tech program is a 4-year undergraduate degree divided into 8 semesters."
    },
    {
        question: "Which of these is a mandatory course in the first year?",
        options: ["Advanced Java", "Engineering Physics", "Cloud Computing", "Digital Marketing"],
        correct: 1,
        explanation: "Engineering Physics is a mandatory first-year course that builds fundamental scientific knowledge."
    },
    {
        question: "How many departments does the college currently have?",
        options: ["5", "7", "9", "11"],
        correct: 1,
        explanation: "The college has 7 departments covering various engineering disciplines and management studies."
    },
    {
        question: "What is the college motto?",
        options: ["Knowledge is Power", "Excellence in Education", "Innovation & Integrity", "Wisdom & Progress"],
        correct: 2,
        explanation: "The college motto 'Innovation & Integrity' reflects our commitment to ethical innovation."
    },
    {
        question: "Which accreditation does the college hold?",
        options: ["NBA", "NAAC", "Both NBA and NAAC", "ISO 9001"],
        correct: 2,
        explanation: "The college is accredited by both NBA (National Board of Accreditation) and NAAC (National Assessment and Accreditation Council)."
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let timerEnabled = false;
let timeLeft = 30;
let timerInterval = null;

// ============================================
// DOM ELEMENTS
// ============================================
const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const submitBtn = document.getElementById('submit-btn');
const nextBtn = document.getElementById('next-btn');
const retakeBtn = document.getElementById('retake-btn');
const shareBtn = document.getElementById('share-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedback = document.getElementById('feedback');
const feedbackMessage = document.getElementById('feedback-message');
const feedbackExplanation = document.getElementById('feedback-explanation');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const timerToggle = document.getElementById('timer-toggle');
const timerDisplay = document.getElementById('timer-display');
const timerText = document.getElementById('timer-text');
const adminAccess = document.getElementById('admin-access');
const adminPanel = document.getElementById('admin-panel');
const adminClose = document.getElementById('admin-close');
const downloadCSV = document.getElementById('download-csv');
const questionCount = document.getElementById('question-count');

// ============================================
// EVENT LISTENERS
// ============================================
startBtn.addEventListener('click', startQuiz);
submitBtn.addEventListener('click', submitAnswer);
nextBtn.addEventListener('click', nextQuestion);
retakeBtn.addEventListener('click', retakeQuiz);
shareBtn.addEventListener('click', shareResults);
adminAccess.addEventListener('click', openAdminPanel);
adminClose.addEventListener('click', closeAdminPanel);
downloadCSV.addEventListener('click', downloadQuestionsCSV);

// Keyboard navigation
document.addEventListener('keydown', handleKeyPress);

// ============================================
// QUIZ FUNCTIONS
// ============================================

/**
 * Initialize and start the quiz
 */
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    userAnswers = [];
    timerEnabled = timerToggle.checked;
    
    // Switch screens with animation
    welcomeScreen.classList.remove('active');
    setTimeout(() => {
        quizScreen.classList.add('active');
        displayQuestion();
    }, 300);
}

/**
 * Display current question with options
 */
function displayQuestion() {
    const question = quizData[currentQuestion];
    
    // Update progress
    updateProgress();
    
    // Display question
    questionText.textContent = question.question;
    questionText.setAttribute('aria-label', `Question ${currentQuestion + 1}: ${question.question}`);
    
    // Clear previous options
    optionsContainer.innerHTML = '';
    
    // Create option buttons
    question.options.forEach((option, index) => {
        const optionBtn = document.createElement('button');
        optionBtn.classList.add('option');
        optionBtn.textContent = option;
        optionBtn.setAttribute('role', 'radio');
        optionBtn.setAttribute('aria-checked', 'false');
        optionBtn.setAttribute('aria-label', `Option ${String.fromCharCode(65 + index)}: ${option}`);
        optionBtn.setAttribute('tabindex', '0');
        optionBtn.dataset.index = index;
        
        optionBtn.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionBtn);
    });
    
    // Reset feedback and buttons
    feedback.classList.add('hidden');
    submitBtn.classList.remove('hidden');
    submitBtn.disabled = true;
    nextBtn.classList.add('hidden');
    
    // Start timer if enabled
    if (timerEnabled) {
        startTimer();
    }
}

/**
 * Handle option selection
 */
function selectOption(index) {
    // Remove previous selection
    const options = document.querySelectorAll('.option');
    options.forEach(opt => {
        opt.classList.remove('selected');
        opt.setAttribute('aria-checked', 'false');
    });
    
    // Select current option
    options[index].classList.add('selected');
    options[index].setAttribute('aria-checked', 'true');
    
    // Enable submit button
    submitBtn.disabled = false;
}

/**
 * Submit and check the answer
 */
function submitAnswer() {
    const selectedOption = document.querySelector('.option.selected');
    
    if (!selectedOption) {
        return;
    }
    
    // Stop timer
    if (timerEnabled) {
        clearInterval(timerInterval);
    }
    
    const selectedIndex = parseInt(selectedOption.dataset.index);
    const question = quizData[currentQuestion];
    const isCorrect = selectedIndex === question.correct;
    
    // Store user answer
    userAnswers.push({
        question: question.question,
        selected: question.options[selectedIndex],
        correct: question.options[question.correct],
        isCorrect: isCorrect
    });
    
    // Update score
    if (isCorrect) {
        score++;
    }
    
    // Display feedback
    showFeedback(isCorrect, question);
    
    // Disable all options
    const options = document.querySelectorAll('.option');
    options.forEach(opt => {
        opt.classList.add('disabled');
        opt.disabled = true;
    });
    
    // Highlight correct/incorrect
    selectedOption.classList.add(isCorrect ? 'correct' : 'incorrect');
    if (!isCorrect) {
        options[question.correct].classList.add('correct');
    }
    
    // Update buttons
    submitBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    
    // Focus on next button for keyboard users
    nextBtn.focus();
}

/**
 * Show feedback message with animation
 */
function showFeedback(isCorrect, question) {
    feedback.classList.remove('hidden', 'correct', 'incorrect');
    feedback.classList.add(isCorrect ? 'correct' : 'incorrect');
    
    feedbackMessage.textContent = isCorrect ? '✓ Correct!' : '✗ Incorrect';
    feedbackExplanation.textContent = question.explanation;
    
    // Announce to screen readers
    feedback.setAttribute('aria-live', 'assertive');
}

/**
 * Move to next question or show results
 */
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < quizData.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

/**
 * Display final results
 */
function showResults() {
    quizScreen.classList.remove('active');
    
    setTimeout(() => {
        resultsScreen.classList.add('active');
        
        // Calculate percentage
        const percentage = Math.round((score / quizData.length) * 100);
        
        // Animate score circle
        animateScoreCircle(percentage);
        
        // Display score
        document.getElementById('score-percentage').textContent = percentage + '%';
        document.getElementById('score-fraction').textContent = `${score}/${quizData.length}`;
        
        // Performance message
        const performanceMessage = getPerformanceMessage(percentage);
        document.getElementById('performance-message').textContent = performanceMessage;
        
        // Display detailed results
        displayDetailedResults();
    }, 300);
}

/**
 * Animate the score ring
 */
function animateScoreCircle(percentage) {
    const circle = document.getElementById('score-ring-fill');
    const circumference = 2 * Math.PI * 90; // radius = 90
    const offset = circumference - (percentage / 100) * circumference;
    
    setTimeout(() => {
        circle.style.strokeDashoffset = offset;
    }, 500);
}

/**
 * Get performance message based on score
 */
function getPerformanceMessage(percentage) {
    if (percentage >= 90) {
        return "Outstanding! You're a college expert! 🌟";
    } else if (percentage >= 70) {
        return "Great job! You know your college well! 👏";
    } else if (percentage >= 50) {
        return "Good effort! Keep learning about our college! 📚";
    } else {
        return "Nice try! Explore more about our college! 💪";
    }
}

/**
 * Display detailed results summary
 */
function displayDetailedResults() {
    const summaryContainer = document.getElementById('results-summary');
    summaryContainer.innerHTML = '<h3 style="margin-bottom: 20px;">Question Summary</h3>';
    
    userAnswers.forEach((answer, index) => {
        const resultItem = document.createElement('div');
        resultItem.classList.add('result-item', answer.isCorrect ? 'correct' : 'incorrect');
        
        resultItem.innerHTML = `
            <div class="result-question">
                <strong>Q${index + 1}:</strong> ${answer.question}
            </div>
            <div class="result-answer">
                ${answer.isCorrect ? '✓' : '✗'} Your answer: ${answer.selected}
                ${!answer.isCorrect ? `<br>Correct answer: ${answer.correct}` : ''}
            </div>
        `;
        
        summaryContainer.appendChild(resultItem);
    });
}

/**
 * Retake quiz - reset everything
 */
function retakeQuiz() {
    resultsScreen.classList.remove('active');
    
    setTimeout(() => {
        welcomeScreen.classList.add('active');
    }, 300);
}

/**
 * Share results (screenshot or social share)
 */
function shareResults() {
    const percentage = Math.round((score / quizData.length) * 100);
    const text = `I scored ${score}/${quizData.length} (${percentage}%) on the College Knowledge Quiz! 🎓`;
    
    // Check if Web Share API is supported
    if (navigator.share) {
        navigator.share({
            title: 'College Quiz Results',
            text: text,
            url: window.location.href
        }).catch(err => console.log('Share cancelled'));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(text).then(() => {
            alert('Results copied to clipboard! Share it with your friends! 📋');
        }).catch(err => {
            alert('Unable to share. Please take a screenshot! 📸');
        });
    }
}

// ============================================
// TIMER FUNCTIONS
// ============================================

/**
 * Start countdown timer
 */
function startTimer() {
    timeLeft = 30;
    timerDisplay.classList.remove('hidden', 'warning');
    updateTimerDisplay();
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        // Warning at 10 seconds
        if (timeLeft <= 10) {
            timerDisplay.classList.add('warning');
        }
        
        // Time's up
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            autoSubmit();
        }
    }, 1000);
}

/**
 * Update timer display
 */
function updateTimerDisplay() {
    timerText.textContent = timeLeft;
    timerDisplay.setAttribute('aria-label', `${timeLeft} seconds remaining`);
}

/**
 * Auto-submit when time runs out
 */
function autoSubmit() {
    const selectedOption = document.querySelector('.option.selected');
    
    if (selectedOption) {
        submitAnswer();
    } else {
        // No answer selected - mark as incorrect
        userAnswers.push({
            question: quizData[currentQuestion].question,
            selected: 'No answer',
            correct: quizData[currentQuestion].options[quizData[currentQuestion].correct],
            isCorrect: false
        });
        
        feedback.classList.remove('hidden');
        feedback.classList.add('incorrect');
        feedbackMessage.textContent = '⏰ Time\'s up!';
        feedbackExplanation.textContent = quizData[currentQuestion].explanation;
        
        submitBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
        
        // Highlight correct answer
        const options = document.querySelectorAll('.option');
        options.forEach(opt => {
            opt.classList.add('disabled');
            opt.disabled = true;
        });
        options[quizData[currentQuestion].correct].classList.add('correct');
    }
}

// ============================================
// PROGRESS UPDATE
// ============================================

/**
 * Update progress bar and text
 */
function updateProgress() {
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressBar.style.width = progress + '%';
    progressText.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    
    // Update ARIA attributes
    const progressContainer = document.querySelector('.progress-container');
    progressContainer.setAttribute('aria-valuenow', progress);
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

/**
 * Handle keyboard shortcuts
 */
function handleKeyPress(e) {
    // Only in quiz screen
    if (!quizScreen.classList.contains('active')) {
        return;
    }
    
    const options = document.querySelectorAll('.option:not(.disabled)');
    
    // Number keys 1-4 to select options
    if (e.key >= '1' && e.key <= '4') {
        const index = parseInt(e.key) - 1;
        if (options[index]) {
            selectOption(index);
        }
    }
    
    // Enter to submit
    if (e.key === 'Enter' && !submitBtn.disabled && !submitBtn.classList.contains('hidden')) {
        submitAnswer();
    }
    
    // Space or Enter for next
    if ((e.key === ' ' || e.key === 'Enter') && !nextBtn.classList.contains('hidden')) {
        e.preventDefault();
        nextQuestion();
    }
}

// ============================================
// ADMIN PANEL FUNCTIONS
// ============================================

/**
 * Open admin panel
 */
function openAdminPanel() {
    adminPanel.classList.remove('hidden');
    questionCount.textContent = quizData.length;
}

/**
 * Close admin panel
 */
function closeAdminPanel() {
    adminPanel.classList.add('hidden');
}

/**
 * Download questions as CSV
 */
function downloadQuestionsCSV() {
    let csvContent = "Question,Option A,Option B,Option C,Option D,Correct Answer,Explanation\n";
    
    quizData.forEach(q => {
        const row = [
            `"${q.question}"`,
            `"${q.options[0]}"`,
            `"${q.options[1]}"`,
            `"${q.options[2]}"`,
            `"${q.options[3]}"`,
            `"${q.options[q.correct]}"`,
            `"${q.explanation}"`
        ].join(',');
        
        csvContent += row + "\n";
    });
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quiz_questions.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize quiz on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('College Knowledge Quiz loaded successfully!');
    console.log(`Total Questions: ${quizData.length}`);
    
    // Set initial focus
    startBtn.focus();
});