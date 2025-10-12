// Main application initialization

// State management
let currentSurvey = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let accountBalance = 0;
let completedSurveys = [];
let surveysCompletedToday = 0;
let isPremiumUser = false;
let selectedPlan = null;

// DOM elements
const surveysContainer = document.getElementById('surveys-container');
const surveyModal = document.getElementById('survey-modal');
const upgradeModal = document.getElementById('upgrade-modal');
const closeModal = document.getElementById('close-modal');
const closeUpgradeModal = document.getElementById('close-upgrade-modal');
const modalTitle = document.getElementById('modal-title');
const modalSubtitle = document.getElementById('modal-subtitle');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const progressBar = document.getElementById('progress-bar');
const questionScreen = document.getElementById('question-screen');
const completionScreen = document.getElementById('completion-screen');
const earnedAmount = document.getElementById('earned-amount');
const finishButton = document.getElementById('finish-button');
const balanceDisplay = document.getElementById('balance');
const completedCountDisplay = document.getElementById('completed-count');
const maxSurveysDisplay = document.getElementById('max-surveys');
const premiumBadge = document.getElementById('premium-badge');
const selectPlanButton = document.getElementById('select-plan-button');
const copyTillButton = document.getElementById('copy-till-button');
const paymentAmountDisplay = document.getElementById('payment-amount');
const mpesaCodeInput = document.getElementById('mpesa-code-input');
const submitPaymentButton = document.getElementById('submit-payment-button');
const finishPaymentButton = document.getElementById('finish-payment-button');
const planSelectionScreen = document.getElementById('plan-selection-screen');
const paymentScreen = document.getElementById('payment-screen');
const successScreen = document.getElementById('success-screen');
const stepNumbers = document.querySelectorAll('.step-number');
const stepLabels = document.querySelectorAll('.step-label');
const paymentPlans = document.querySelectorAll('.payment-plan');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Load user data
    loadState();
    
    // Generate initial survey cards
    generateSurveyCards();
    
    // Setup time
    updateTime();
    setInterval(updateTime, 60000);
    
    // Setup event listeners
    setupEventListeners();
    
    // Setup payment listeners
    setupPaymentListeners();
});

// Setup all event listeners
function setupEventListeners() {
    // Modal close buttons
    closeModal.addEventListener('click', function() {
        surveyModal.style.display = 'none';
    });
    
    closeUpgradeModal.addEventListener('click', function() {
        upgradeModal.style.display = 'none';
    });
    
    // Navigation buttons
    prevButton.addEventListener('click', prevQuestion);
    nextButton.addEventListener('click', nextQuestion);
    finishButton.addEventListener('click', finishSurvey);
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === surveyModal) {
            surveyModal.style.display = 'none';
        }
        if (event.target === upgradeModal) {
            upgradeModal.style.display = 'none';
        }
    });
    
    // Save state when leaving the page
    window.addEventListener('beforeunload', saveState);
}