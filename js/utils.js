// Utility functions

// Function to update time
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    document.getElementById('current-time').textContent = timeString;
}

// Function to copy Till number to clipboard
function copyTillNumber() {
    const tillNumber = "9824375";
    navigator.clipboard.writeText(tillNumber).then(() => {
        // Show success feedback
        const originalText = copyTillButton.innerHTML;
        copyTillButton.innerHTML = '<i class="fas fa-check"></i> Copied!';
        copyTillButton.style.background = '#4CAF50';
        
        setTimeout(() => {
            copyTillButton.innerHTML = originalText;
            copyTillButton.style.background = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert('Failed to copy Till number. Please manually copy: 9824375');
    });
}

// Function to show a specific payment screen
function showScreen(screen) {
    // Hide all screens
    planSelectionScreen.classList.remove('active');
    paymentScreen.classList.remove('active');
    successScreen.classList.remove('active');
    
    // Show the requested screen
    screen.classList.add('active');
}

// Function to update payment steps
function updatePaymentSteps(step) {
    // Reset all steps
    stepNumbers.forEach((stepNumber, index) => {
        if (index < step) {
            stepNumber.classList.add('active');
        } else {
            stepNumber.classList.remove('active');
        }
    });
    
    stepLabels.forEach((stepLabel, index) => {
        if (index < step) {
            stepLabel.classList.add('active');
        } else {
            stepLabel.classList.remove('active');
        }
    });
}

// Function to save state to localStorage
function saveState() {
    localStorage.setItem('completedSurveys', JSON.stringify(completedSurveys));
    localStorage.setItem('accountBalance', accountBalance.toString());
    localStorage.setItem('surveysCompletedToday', surveysCompletedToday.toString());
    localStorage.setItem('lastCompletedDate', new Date().toDateString());
    localStorage.setItem('isPremiumUser', isPremiumUser.toString());
}

// Function to load state from localStorage
function loadState() {
    const savedCompletedSurveys = localStorage.getItem('completedSurveys');
    if (savedCompletedSurveys) {
        completedSurveys = JSON.parse(savedCompletedSurveys);
    }
    
    const savedBalance = localStorage.getItem('accountBalance');
    if (savedBalance) {
        accountBalance = parseInt(savedBalance);
        balanceDisplay.textContent = accountBalance;
    }
    
    const savedSurveysCompletedToday = localStorage.getItem('surveysCompletedToday');
    if (savedSurveysCompletedToday) {
        // Check if it's a new day
        const lastCompletedDate = localStorage.getItem('lastCompletedDate');
        const today = new Date().toDateString();
        
        if (lastCompletedDate === today) {
            surveysCompletedToday = parseInt(savedSurveysCompletedToday);
        } else {
            surveysCompletedToday = 0;
            localStorage.setItem('lastCompletedDate', today);
        }
        
        completedCountDisplay.textContent = surveysCompletedToday;
    }
    
    const savedIsPremium = localStorage.getItem('isPremiumUser');
    if (savedIsPremium === 'true') {
        isPremiumUser = true;
        maxSurveysDisplay.textContent = 'Unlimited';
        premiumBadge.style.display = 'inline-block';
    }
}