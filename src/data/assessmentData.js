// src/data/assessmentData.js

export const FULFILMENT_AREAS = [
  "Self Connection",
  "Connection to Others",
  "Physical Vitality",
  "Mental Clarity",
  "Spiritual Alignment",
  "Wealth",
  "Lifestyle",
  "Creation",
];

export const AREA_DESCRIPTIONS = {
  "Self Connection": "Your relationship with yourself; self-awareness, self-love, and self-acceptance.",
  "Connection to Others": "The quality of your relationships with family, friends, and community.",
  "Physical Vitality": "Your physical health, energy levels, nutrition, and exercise.",
  "Mental Clarity": "Your mental sharpness, focus, and emotional well-being.",
  "Spiritual Alignment": "Your connection to a higher purpose, values, and inner peace.",
  "Wealth": "Your financial health, abundance, and relationship with money.",
  "Lifestyle": "Your daily routines, home environment, and work-life balance.",
  "Creation": "Your creative expression, hobbies, and sense of contribution to the world.",
};

// --- PLACEHOLDER QUESTIONS ---
// Add 3-5 questions for each area.
// For "slider", the value is taken directly.
// For "mcq" (multiple choice), the value is the index of the chosen option.
export const ACTUAL_ASSESSMENT_QUESTIONS = {
  "Self Connection": [
    { type: 'mcq', question: "How often do you practice self-compassion?", options: ["Rarely", "Sometimes", "Often", "Almost Always"], values: [2.5, 5, 7.5, 10] },
    { type: 'yesno', question: "Do you regularly make time for self-reflection?", value: 10 },
    { type: 'slider', question: "Rate your ability to understand and manage your emotions." },
  ],
  "Connection to Others": [
    { type: 'mcq', question: "How would you rate the quality of your most important relationships?", options: ["Poor", "Fair", "Good", "Excellent"], values: [2.5, 5, 7.5, 10] },
    { type: 'yesno', question: "Do you feel a strong sense of belonging in a community?", value: 10 },
    { type: 'slider', question: "Rate your ability to communicate openly and honestly with others." },
  ],
  "Physical Vitality": [
    { type: 'mcq', question: "On average, how many days a week do you engage in physical activity?", options: ["0-1", "2-3", "4-5", "6-7"], values: [2.5, 5, 7.5, 10] },
    { type: 'yesno', question: "Is your diet predominantly based on whole, unprocessed foods?", value: 10 },
    { type: 'slider', question: "Rate your average energy level throughout the day." },
  ],
  "Mental Clarity": [
    { type: 'slider', question: "Rate your ability to stay focused on a single task." },
    { type: 'yesno', question: "Do you feel mentally sharp and clear most days?", value: 10 },
    { type: 'mcq', question: "How often do you feel overwhelmed by stress?", options: ["Very Often", "Sometimes", "Rarely", "Almost Never"], values: [2.5, 5, 7.5, 10] },
  ],
  "Spiritual Alignment": [
    { type: 'slider', question: "Rate your sense of connection to a purpose greater than yourself." },
    { type: 'yesno', question: "Do your daily actions align with your core values?", value: 10 },
    { type: 'yesno', question: "Do you have a regular practice that brings you inner peace (e.g., meditation)?", value: 10 },
  ],
  "Wealth": [
    { type: 'slider', question: "Rate your level of financial security." },
    { type: 'yesno', question: "Do you have a clear financial plan for your future?", value: 10 },
    { type: 'mcq', question: "How do you feel about your current financial situation?", options: ["Stressed", "Uncertain", "Comfortable", "Abundant"], values: [2.5, 5, 7.5, 10] },
  ],
  "Lifestyle": [
    { type: 'slider', question: "Rate your satisfaction with your current work-life balance." },
    { type: 'yesno', question: "Does your home environment feel like a sanctuary?", value: 10 },
    { type: 'yesno', question: "Do you make time for hobbies and leisure activities you enjoy?", value: 10 },
  ],
  "Creation": [
    { type: 'slider', question: "Rate how frequently you engage in creative activities." },
    { type: 'yesno', question: "Do you feel you are contributing your unique gifts to the world?", value: 10 },
    { type: 'yesno', question: "Do you have a project or hobby that you're passionate about?", value: 10 },
  ],
};

// --- PLACEHOLDER TIPS ---
// Add detailed advice for each area. This will be used in the PDF report.
export const REPORT_TIPS = {
  "Self Connection": "To improve self-connection, try daily journaling, mindfulness meditation, or simply scheduling 10 minutes of quiet time for yourself each day. Ask yourself: 'What do I need right now?'",
  "Connection to Others": "Nurture your relationships by scheduling regular, uninterrupted time with loved ones. Practice active listening and express genuine appreciation to strengthen your bonds.",
  "Physical Vitality": "Focus on small, consistent habits. Add one more serving of vegetables to your day, take a 15-minute walk, or ensure you get 7-8 hours of sleep per night.",
  "Mental Clarity": "Reduce multitasking. Practice the Pomodoro Technique (25 minutes of focused work followed by a 5-minute break). Disconnect from digital devices for at least 30 minutes before bed.",
  "Spiritual Alignment": "Define your core values. Spend time in nature. Explore practices like meditation, prayer, or yoga to connect with your inner self and sense of purpose.",
  "Wealth": "Create a budget to understand your cash flow. Set clear financial goals (e.g., saving for a down payment). Educate yourself about personal finance through books or podcasts.",
  "Lifestyle": "Design a morning and evening routine that supports your well-being. Declutter your living space to create a more peaceful environment. Set boundaries between work and personal time.",
  "Creation": "Schedule time for creative expression, just as you would for an appointment. It doesn't have to be perfect; just allow yourself to play and experiment. Start a small project you're curious about.",
};