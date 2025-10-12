// Survey-related functionality

// Function to generate survey cards
function generateSurveyCards() {
    surveysContainer.innerHTML = '';
    
    surveys.forEach((survey, index) => {
        const card = document.createElement('div');
        card.className = 'survey-card';
        
        // Check if survey is completed
        const isCompleted = completedSurveys.includes(survey.id);
        // Check if survey is locked (user has reached free limit and survey is not completed)
        const isLocked = !isPremiumUser && surveysCompletedToday >= MAX_FREE_SURVEYS && !isCompleted;
        
        // Create a simple hash for consistent colors
        const colorIndex = Math.abs(survey.title.split('').reduce((a, b) => {
            a = ((a << 5) - a) + b.charCodeAt(0);
            return a & a;
        }, 0)) % 360;
        
        const hue = colorIndex;
        
        card.innerHTML = `
            ${isCompleted ? '<div class="completed-badge">Completed</div>' : ''}
            <div class="survey-header">
                <div class="survey-title">${survey.title}</div>
                <div class="survey-icon" style="background: hsl(${hue}, 70%, 60%)">
                    ${survey.title.charAt(0)}
                </div>
            </div>
            <div class="survey-details">
                <div class="survey-questions">
                    <i class="fas fa-question-circle"></i> Questions: ${survey.questions}
                </div>
                ${survey.payout ? `<div class="survey-payout">Payout: Ksh ${survey.payout}</div>` : ''}
            </div>
            <button class="start-btn ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}" 
                    data-index="${index}" 
                    ${isCompleted || isLocked ? 'disabled' : ''}>
                ${isCompleted ? 'Completed' : isLocked ? 'Upgrade Required' : 'Start Survey'}
            </button>
        `;
        
        surveysContainer.appendChild(card);
    });
    
    // Add event listeners to start buttons
    document.querySelectorAll('.start-btn:not(.completed):not(.locked)').forEach(button => {
        button.addEventListener('click', function() {
            const surveyIndex = parseInt(this.getAttribute('data-index'));
            startSurvey(surveyIndex);
        });
    });
    
    // Add event listeners to locked buttons
    document.querySelectorAll('.start-btn.locked').forEach(button => {
        button.addEventListener('click', function() {
            showUpgradeModal();
        });
    });
}

// Function to start a survey
function startSurvey(surveyIndex) {
    currentSurvey = surveys[surveyIndex];
    currentQuestionIndex = 0;
    userAnswers = new Array(currentSurvey.questionsData.length).fill(null);
    
    modalTitle.textContent = currentSurvey.title;
    modalSubtitle.textContent = `Complete all questions to earn Ksh ${currentSurvey.payout}`;
    
    showQuestion();
    updateProgressBar();
    
    surveyModal.style.display = 'block';
}

// Function to show the current question
function showQuestion() {
    const question = currentSurvey.questionsData[currentQuestionIndex];
    questionText.textContent = question.question;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
        }
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    // Update navigation buttons
    prevButton.disabled = currentQuestionIndex === 0;
    nextButton.textContent = currentQuestionIndex === currentSurvey.questionsData.length - 1 ? 'Finish' : 'Next';
}

// Function to select an option
function selectOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    showQuestion(); // Refresh to show selection
}

// Function to update progress bar
function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / currentSurvey.questionsData.length) * 100;
    progressBar.style.width = `${progress}%`;
}

// Function to go to the next question
function nextQuestion() {
    if (userAnswers[currentQuestionIndex] === null) {
        alert('Please select an answer before proceeding.');
        return;
    }
    
    if (currentQuestionIndex < currentSurvey.questionsData.length - 1) {
        currentQuestionIndex++;
        showQuestion();
        updateProgressBar();
    } else {
        // Survey completed
        completeSurvey();
    }
}

// Function to go to the previous question
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
        updateProgressBar();
    }
}

// Function to complete the survey
function completeSurvey() {
    questionScreen.style.display = 'none';
    completionScreen.style.display = 'block';
    earnedAmount.textContent = `+Ksh ${currentSurvey.payout}`;
    
    // Add payout to balance
    accountBalance += currentSurvey.payout;
    balanceDisplay.textContent = accountBalance;
    
    // Mark survey as completed
    if (!completedSurveys.includes(currentSurvey.id)) {
        completedSurveys.push(currentSurvey.id);
        surveysCompletedToday++;
        completedCountDisplay.textContent = surveysCompletedToday;
    }
}

// Function to finish the survey
function finishSurvey() {
    surveyModal.style.display = 'none';
    questionScreen.style.display = 'block';
    completionScreen.style.display = 'none';
    
    // Regenerate survey cards to update status
    generateSurveyCards();
    
    // Show completion message
    alert(`Survey completed! You've earned Ksh ${currentSurvey.payout}. Your new balance is Ksh ${accountBalance}.`);
    
    // Save state
    saveState();
}