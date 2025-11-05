// ===== QUESTION BANK =====
// All 20 CDFCIB practice questions with correct answers and plausible distractors
const questions = [
    {
        question: "When was the Nigeria Security and Civil Defence Corps (NSCDC) established by law?",
        options: ["2003", "2001", "2005", "1999"],
        answer: "2003",
        category: "General Knowledge"
    },
    {
        question: "Who is the current Minister of Interior?",
        options: ["Dr. Olubunmi Tunji-Ojo", "Rauf Aregbesola", "Lt. Gen. Abdulrahman Dambazau", "Ogbeni Rauf Adesoji Aregbesola"],
        answer: "Dr. Olubunmi Tunji-Ojo",
        category: "Current Affairs"
    },
    {
        question: "Which ministry supervises Civil Defence, Fire, Correctional, and Immigration Services?",
        options: ["Ministry of Interior", "Ministry of Defence", "Ministry of Justice", "Ministry of National Security"],
        answer: "Ministry of Interior",
        category: "General Knowledge"
    },
    {
        question: "What is the main duty of the NSCDC?",
        options: ["Protect lives, property, and critical infrastructure", "Border patrol and customs", "Prison management", "Immigration control"],
        answer: "Protect lives, property, and critical infrastructure",
        category: "General Knowledge"
    },
    {
        question: "Who is the current Commandant General of NSCDC?",
        options: ["Dr. Ahmed Abubakar Audi", "Abdullahi Gana Muhammadu", "Ade Abolurin", "Ahmed Abubakar"],
        answer: "Dr. Ahmed Abubakar Audi",
        category: "Current Affairs"
    },
    {
        question: "What is the motto of the NSCDC?",
        options: ["Discipline and Integrity", "Service and Protection", "Duty and Honor", "Peace and Security"],
        answer: "Discipline and Integrity",
        category: "General Knowledge"
    },
    {
        question: "What is the major role of the Nigeria Immigration Service (NIS)?",
        options: ["Control entry and exit of persons in and out of Nigeria", "Prison supervision", "Fire service operations", "Pipeline protection"],
        answer: "Control entry and exit of persons in and out of Nigeria",
        category: "General Knowledge"
    },
    {
        question: "When was the Nigeria Immigration Service (NIS) established?",
        options: ["1963", "1960", "1970", "1975"],
        answer: "1963",
        category: "General Knowledge"
    },
    {
        question: "Who is in charge of the Nigeria Correctional Service (NCoS)?",
        options: ["Controller General Haliru Nababa", "Ja'afaru Ahmed", "Adamu Ahmed", "Mohammed Umar"],
        answer: "Controller General Haliru Nababa",
        category: "Current Affairs"
    },
    {
        question: "What year was the Nigeria Prisons Service renamed Nigeria Correctional Service?",
        options: ["2019", "2020", "2018", "2015"],
        answer: "2019",
        category: "General Knowledge"
    },
    {
        question: "What is the function of the Federal Fire Service (FFS)?",
        options: ["Fire prevention, control, and rescue operations", "Immigration services", "Prison management", "Border security"],
        answer: "Fire prevention, control, and rescue operations",
        category: "General Knowledge"
    },
    {
        question: "What is the official uniform color of the NSCDC?",
        options: ["Cream shirt and wine trouser (for male officers)", "Blue shirt and black trouser", "Green shirt and khaki trouser", "White shirt and navy trouser"],
        answer: "Cream shirt and wine trouser (for male officers)",
        category: "General Knowledge"
    },
    {
        question: "Which act governs the operations of the NSCDC?",
        options: ["NSCDC Act No. 2 of 2003 (amended 2007)", "NSCDC Act No. 1 of 2005", "NSCDC Act No. 5 of 2000", "NSCDC Act No. 3 of 2010"],
        answer: "NSCDC Act No. 2 of 2003 (amended 2007)",
        category: "General Knowledge"
    },
    {
        question: "Which Nigerian agency handles passport issuance?",
        options: ["Nigeria Immigration Service (NIS)", "NSCDC", "Federal Road Safety Corps", "Nigeria Customs Service"],
        answer: "Nigeria Immigration Service (NIS)",
        category: "General Knowledge"
    },
    {
        question: "What is the full meaning of CDFCIB?",
        options: ["Civil Defence, Correctional, Fire, and Immigration Services Board", "Civil Defence, Fire, Correctional, Immigration Board", "Central Defence, Fire, Correctional, Immigration Bureau", "Civil Defence Forces Command and Immigration Board"],
        answer: "Civil Defence, Correctional, Fire, and Immigration Services Board",
        category: "General Knowledge"
    },
    {
        question: "Where is the headquarters of the Ministry of Interior located?",
        options: ["Abuja, Nigeria", "Lagos, Nigeria", "Port Harcourt, Nigeria", "Kano, Nigeria"],
        answer: "Abuja, Nigeria",
        category: "General Knowledge"
    },
    {
        question: "What is the vision of the NSCDC?",
        options: ["To build a disciplined and well-trained corps for national protection", "To ensure border security", "To manage correctional facilities", "To provide fire safety services"],
        answer: "To build a disciplined and well-trained corps for national protection",
        category: "General Knowledge"
    },
    {
        question: "Which agency manages prisons and inmates in Nigeria?",
        options: ["Nigeria Correctional Service (NCoS)", "NSCDC", "Nigeria Police Force", "Nigeria Immigration Service"],
        answer: "Nigeria Correctional Service (NCoS)",
        category: "General Knowledge"
    },
    {
        question: "Which agency fights pipeline vandalism in Nigeria?",
        options: ["Nigeria Security and Civil Defence Corps (NSCDC)", "Nigeria Police Force", "Nigerian Army", "Nigeria Customs Service"],
        answer: "Nigeria Security and Civil Defence Corps (NSCDC)",
        category: "General Knowledge"
    },
    {
        question: "When was the current Minister of Interior sworn into office?",
        options: ["August 21, 2023", "May 29, 2023", "June 15, 2023", "July 10, 2023"],
        answer: "August 21, 2023",
        category: "Current Affairs"
    }
];

// Shuffle options for each question to make test more dynamic
questions.forEach(q => {
    const correctAnswer = q.answer;
    const shuffled = [...q.options].sort(() => Math.random() - 0.5);
    q.options = shuffled;
    // Ensure answer still points to correct text after shuffle
    q.answer = correctAnswer;
});

// ===== GLOBAL STATE VARIABLES =====
let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);

// ===== MAIN FUNCTIONS =====

/**
 * Start the test - Hide start screen and show quiz screen
 */
function startTest() {
    document.getElementById('startScreen').classList.remove('active');
    document.getElementById('quizScreen').classList.add('active');
    displayQuestion();
}

/**
 * Display the current question and its options
 */
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressFill').parentElement.setAttribute('aria-valuenow', progress);
    
    // Update question counter
    document.getElementById('questionCounter').textContent = 
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    
    // Display question text
    document.getElementById('questionText').textContent = question.question;
    
    // Display options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionLetter = String.fromCharCode(65 + index); // A, B, C, D
        const optionWrapper = document.createElement('div');
        optionWrapper.className = 'option-wrapper';
        
        const radioInput = document.createElement('input');
        radioInput.type = 'radio';
        radioInput.name = 'answer';
        radioInput.id = `option${index}`;
        radioInput.value = option;
        radioInput.onchange = handleAnswerSelect;
        
        // Check if this option was previously selected
        if (userAnswers[currentQuestionIndex] === option) {
            radioInput.checked = true;
        }
        
        const label = document.createElement('label');
        label.className = 'option-label';
        label.htmlFor = `option${index}`;
        label.innerHTML = `<strong>${optionLetter}.</strong> ${option}`;
        
        optionWrapper.appendChild(radioInput);
        optionWrapper.appendChild(label);
        optionsContainer.appendChild(optionWrapper);
    });
    
    // Update button states
    updateNavigationButtons();
}

/**
 * Handle when user selects an answer
 */
function handleAnswerSelect(event) {
    userAnswers[currentQuestionIndex] = event.target.value;
    updateNavigationButtons();
}

/**
 * Update the state of navigation buttons (Previous, Next, Submit)
 */
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    // Previous button - disabled on first question
    prevBtn.disabled = currentQuestionIndex === 0;
    
    // Next/Submit button logic
    const isAnswered = userAnswers[currentQuestionIndex] !== null;
    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    
    if (isLastQuestion) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
        submitBtn.disabled = !isAnswered;
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
        nextBtn.disabled = !isAnswered;
    }
}

/**
 * Navigate to the next question
 */
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
}

/**
 * Navigate to the previous question
 */
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

/**
 * Submit the test and show results
 */
function submitTest() {
    document.getElementById('quizScreen').classList.remove('active');
    document.getElementById('resultScreen').classList.add('active');
    displayResults();
}

/**
 * Calculate score and display detailed results with review
 */
function displayResults() {
    let correctCount = 0;
    
    // Calculate score
    questions.forEach((question, index) => {
        if (userAnswers[index] === question.answer) {
            correctCount++;
        }
    });
    
    const percentage = Math.round((correctCount / questions.length) * 100);
    
    // Display score
    document.getElementById('scoreText').textContent = 
        `You scored ${correctCount} out of ${questions.length}`;
    document.getElementById('scorePercentage').textContent = 
        `${percentage}% Correct`;
    
    // Display detailed review
    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '';
    
    questions.forEach((question, index) => {
        const isCorrect = userAnswers[index] === question.answer;
        
        const reviewItem = document.createElement('div');
        reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        const questionNum = document.createElement('div');
        questionNum.className = 'review-question';
        questionNum.textContent = `${index + 1}. ${question.question}`;
        
        const userAnswerDiv = document.createElement('div');
        userAnswerDiv.className = `review-answer user ${isCorrect ? 'correct-ans' : 'incorrect-ans'}`;
        userAnswerDiv.innerHTML = `<span class="icon">${isCorrect ? '✅' : '❌'}</span><strong>Your answer:</strong> ${userAnswers[index] || 'Not answered'}`;
        
        reviewItem.appendChild(questionNum);
        reviewItem.appendChild(userAnswerDiv);
        
        // Show correct answer if user was wrong
        if (!isCorrect) {
            const correctAnswerDiv = document.createElement('div');
            correctAnswerDiv.className = 'review-answer correct-ans';
            correctAnswerDiv.innerHTML = `<span class="icon">✓</span><strong>Correct answer:</strong> ${question.answer}`;
            reviewItem.appendChild(correctAnswerDiv);
        }
        
        reviewContainer.appendChild(reviewItem);
    });
}

/**
 * Restart the test from the beginning
 */
function restartTest() {
    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);
    
    document.getElementById('resultScreen').classList.remove('active');
    document.getElementById('startScreen').classList.add('active');
}

// ===== EVENT LISTENERS =====

/**
 * Initialize keyboard navigation support when page loads
 */
document.addEventListener('DOMContentLoaded', function() {
    // Add keyboard navigation support (Arrow keys)
    document.addEventListener('keydown', function(e) {
        const quizScreen = document.getElementById('quizScreen');
        if (quizScreen.classList.contains('active')) {
            if (e.key === 'ArrowRight' && !document.getElementById('nextBtn').disabled) {
                nextQuestion();
            } else if (e.key === 'ArrowLeft' && !document.getElementById('prevBtn').disabled) {
                previousQuestion();
            }
        }
    });
});