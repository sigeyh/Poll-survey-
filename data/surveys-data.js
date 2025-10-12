// Survey data with questions
const surveys = [
    {
        id: 1,
        title: "INFOTRACK",
        questions: 14,
        payout: 59,
        color: "#FF6B6B",
        questionsData: [
            {
                question: "How often do you use online information services?",
                options: ["Daily", "Weekly", "Monthly", "Rarely", "Never"]
            },
            {
                question: "Which type of information do you search for most frequently?",
                options: ["News", "Educational", "Entertainment", "Business", "Health"]
            },
            {
                question: "How satisfied are you with current information services?",
                options: ["Very satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very dissatisfied"]
            }
        ]
    },
    {
        id: 2,
        title: "TECH GADGETS",
        questions: 8,
        payout: 70,
        color: "#45B7D1",
        questionsData: [
            {
                question: "How many tech gadgets do you own?",
                options: ["0-2", "3-5", "6-8", "9+"]
            },
            {
                question: "Which gadget do you use most frequently?",
                options: ["Smartphone", "Laptop", "Tablet", "Smartwatch", "Other"]
            },
            {
                question: "How important are gadget features to you?",
                options: ["Very important", "Important", "Neutral", "Not important"]
            }
        ]
    },
    {
        id: 3,
        title: "DIGITAL SKILLS",
        questions: 8,
        payout: 80,
        color: "#FECA57",
        questionsData: [
            {
                question: "How would you rate your digital skills?",
                options: ["Beginner", "Intermediate", "Advanced", "Expert"]
            },
            {
                question: "Which digital skill do you use most often?",
                options: ["Email", "Social Media", "Office Software", "Coding", "Design"]
            },
            {
                question: "How important are digital skills in your daily life?",
                options: ["Very important", "Important", "Neutral", "Not important"]
            }
        ]
    },
    {
        id: 4,
        title: "CYBERSECURITY",
        questions: 8,
        payout: 85,
        color: "#54A0FF",
        questionsData: [
            {
                question: "How concerned are you about online security?",
                options: ["Very concerned", "Concerned", "Neutral", "Not concerned"]
            },
            {
                question: "Which security measures do you use?",
                options: ["Antivirus", "VPN", "Two-factor authentication", "Password manager", "None"]
            },
            {
                question: "Have you ever been a victim of cybercrime?",
                options: ["Yes", "No", "Not sure"]
            }
        ]
    },
    {
        id: 5,
        title: "FINTECH",
        questions: 8,
        payout: 68,
        color: "#5F27CD",
        questionsData: [
            {
                question: "How often do you use fintech services?",
                options: ["Daily", "Weekly", "Monthly", "Rarely", "Never"]
            },
            {
                question: "Which fintech service do you use most?",
                options: ["Mobile banking", "Digital payments", "Investment apps", "Loan apps", "Insurance apps"]
            },
            {
                question: "How satisfied are you with current fintech services?",
                options: ["Very satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very dissatisfied"]
            }
        ]
    },
    {
        id: 6,
        title: "AI ADOPTION",
        questions: 8,
        payout: 72,
        color: "#00D2D3",
        questionsData: [
            {
                question: "How familiar are you with artificial intelligence?",
                options: ["Very familiar", "Somewhat familiar", "Not very familiar", "Not at all familiar"]
            },
            {
                question: "Do you use any AI-powered tools or services?",
                options: ["Yes, regularly", "Yes, occasionally", "No, but interested", "No, not interested"]
            }
        ]
    },
    {
        id: 7,
        title: "SAFARICOM",
        questions: 13,
        payout: 80,
        color: "#EE5A24",
        questionsData: [
            {
                question: "How long have you been a Safaricom customer?",
                options: ["Less than 1 year", "1-3 years", "3-5 years", "More than 5 years"]
            },
            {
                question: "Which Safaricom service do you use most?",
                options: ["Voice calls", "Mobile data", "M-Pesa", "SMS", "Other"]
            }
        ]
    }
];

// Plan pricing
const planPrices = {
    basic: 150,
    medium: 350,
    premium: 700
};

// Constants
const MAX_FREE_SURVEYS = 3;