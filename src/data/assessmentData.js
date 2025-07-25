// src/data/assessmentData.js

// --- 1. FINALIZED AREA DATA STRUCTURE ---
export const FULFILMENT_AREAS_DATA = [
  { 
    name: "Self Connection",
    icon: "🧘",
    description: "Your relationship with yourself; self-awareness, self-love, and self-acceptance.",
    minLabel: "Disconnected", // <-- NEW
    maxLabel: "Complete Being", // <-- NEW
    alignmentText: { /* ... */ }
  },
  { 
    name: "Connection to Others",
    icon: "🤝",
    description: "The quality of your relationships with family, friends, and community.",
    minLabel: "Isolated", // <-- NEW
    maxLabel: "Fully Supported", // <-- NEW
    alignmentText: { /* ... */ }
  },
  { 
    name: "Physical Vitality",
    icon: "❤️‍🩹",
    description: "Your physical health, energy levels, nutrition, and exercise.",
    minLabel: "Depleted", // <-- NEW
    maxLabel: "Charged", // <-- NEW
    alignmentText: { /* ... */ }
  },
  { 
    name: "Mental Alignment",
    icon: "🧠",
    description: "Your mental sharpness, focus and emotional well-being.",
    minLabel: "Cluttered", // <-- NEW
    maxLabel: "Clear & Focused", // <-- NEW
    alignmentText: { /* ... */ }
  },
  { 
    name: "Spiritual Alignment",
    icon: "✨",
    description: "Your connection to a higher purpose, values and inner peace.",
    minLabel: "Off-Path", // <-- NEW
    maxLabel: "Soul Aligned", // <-- NEW
    alignmentText: { /* ... */ }
  },
  { 
    name: "Wealth",
    icon: "💰",
    description: "Your financial health, abundance and relationship with money.",
    minLabel: "Blocked", // <-- NEW
    maxLabel: "Abundant", // <-- NEW
    alignmentText: { /* ... */ }
  },
  { 
    name: "Lifestyle",
    icon: "🏡",
    description: "Your daily routines, home environment, and work-life balance.",
    minLabel: "Chaotic", // <-- NEW
    maxLabel: "Intentional", // <-- NEW
    alignmentText: { /* ... */ }
  },
  { 
    name: "Creation",
    icon: "🎨",
    description: "This where you channel your energy; creativity, business, projects, even children...your sense of contribution to the world.",
    minLabel: "Stagnant", // <-- NEW
    maxLabel: "Flowing", // <-- NEW
    alignmentText: { /* ... */ }
  },
];

// --- 2. FINALIZED QUESTIONS ---
export const ACTUAL_ASSESSMENT_QUESTIONS = {
  "Self Connection": [
    { type: 'mcq', question: "How often do you practice self-compassion (e.g., forgiving yourself for mistakes)?", options: ["Rarely, I'm very self-critical", "Sometimes, but I often dwell on flaws", "Often, I try to be kind to myself", "Almost always, I treat myself with kindness"], values: [2.5, 5, 7.5, 10] },
    { type: 'mcq', isReversed: true, question: "How often do you berate or diminish yourself internally?", explanation: "This relates to negative self-talk and internal criticism.", options: ["Very frequently", "Often", "Sometimes", "Rarely or never"], values: [2.5, 5, 7.5, 10] },
    { type: 'slider', question: "Rate your ability to understand and manage your emotions.", minLabel: "I get uncontrollably upset and don't know why", maxLabel: "I can observe feelings as they arise and understand them" },
  ],
  "Connection to Others": [
    { type: 'slider', question: "Rate the quality of your most important relationships.", minLabel: "Strained and distant", maxLabel: "Supportive and connected" },
    { type: 'mcq', question: "How often do you feel genuinely heard and understood by others?", options: ["Rarely", "Sometimes", "Most of the time", "Almost always"], values: [2.5, 5, 7.5, 10] },
  ],
  "Physical Vitality": [
     { type: 'slider', question: "Rate your average energy level throughout a typical day.", minLabel: "Exhausted", maxLabel: "Energized and vibrant" },
     { type: 'mcq', question: "How would you describe your current eating habits?", options: ["Mostly processed/takeout", "A mix of healthy and unhealthy", "Mostly whole, nutritious foods", "Consistently healthy and balanced"], values: [2.5, 5, 7.5, 10] },
  ],
  "Mental Alignment": [ // <-- RENAMED and UPDATED
     { type: 'slider', question: "How often do you engage in mind-stilling practices (e.g., meditation, breathwork, a quiet walk)?", minLabel: "Almost never", maxLabel: "It's a daily, non-negotiable practice" },
     { type: 'mcq', isReversed: true, question: "How often do you feel overwhelmed by your thoughts or mental 'clutter'?", options: ["Constantly", "Often", "Sometimes", "Rarely"], values: [2.5, 5, 7.5, 10] },
  ],
  "Spiritual Alignment": [
    { type: 'slider', question: "How connected do you feel to a sense of purpose or meaning in your life?", minLabel: "Feeling lost and without purpose", maxLabel: "Living with a clear sense of purpose" },
    { type: 'mcq', question: "Do your daily actions and decisions reflect your deepest personal values?", options: ["Rarely", "Sometimes", "Often", "Almost always"], values: [2.5, 5, 7.5, 10] },
  ],
  "Wealth": [ // <-- UPDATED
    { type: 'slider', question: "How do you feel your wealth is flowing to you?", minLabel: "Completely closed off", maxLabel: "More than I can handle is coming to me" },
    { type: 'mcq', question: "Do you have a clear understanding and plan for your money (budgeting, saving, investing)?", options: ["No plan at all", "I have some general ideas", "I have a basic plan I follow", "I have a detailed plan I review regularly"], values: [2.5, 5, 7.5, 10] },
  ],
  "Lifestyle": [ // <-- UPDATED
    { type: 'slider', question: "Rate your satisfaction with your current work-life balance.", minLabel: "Always busy, no time for myself", maxLabel: "Freedom to spend my time how I choose" },
    { type: 'mcq', question: "Does your home environment feel like a place of rest and rejuvenation?", options: ["No, it's a source of stress", "It's functional, but not relaxing", "It's mostly peaceful", "Yes, it's my sanctuary"], values: [2.5, 5, 7.5, 10] },
  ],
  "Creation": [ // <-- UPDATED
    { type: 'mcq', question: "Do you have a primary focus (a project, business, or role) where you channel your fulfillment into creating something meaningful?", options: ["No, I feel my potential is untapped", "I'm not sure where to focus", "I contribute in small ways, but lack a central focus", "Yes, I have a clear and active focus for my creative energy"], values: [2.5, 5, 7.5, 10] },
    { type: 'slider', question: "Rate your sense of progress towards your most important creative or contribution-based goal.", minLabel: "Stuck and making no progress", maxLabel: "In a state of consistent flow and progress" },
  ],
};

// --- 3. FINALIZED REPORT TIPS ---
export const REPORT_TIPS = {
  "Self Connection": "Try 'bookending' your day. Spend the first 5 minutes upon waking and the last 5 minutes before sleep in quiet reflection, without a screen. Ask: 'What do I need today?' and 'What can I let go of from today?'",
  "Connection to Others": "Practice active generosity. Once a week, do something for someone in your circle with no expectation of return—send an encouraging text, share a resource you know they'd like, or truly listen to them for 15 minutes.",
  "Physical Vitality": "Focus on 'energy Givers' vs. 'energy Takers'. At the end of the day, list one food you ate or activity you did that gave you energy, and one that took it away. Aim to do one more 'giver' activity tomorrow.",
  "Mental Alignment": "Schedule 'worry time'. Set aside 10 minutes each day to consciously think about your worries. When a worry comes up outside that time, acknowledge it and tell yourself you'll deal with it during the scheduled slot. This can reduce mental clutter.",
  "Spiritual Alignment": "Identify your 'Value for the Week'. Pick one of your core values (e.g., 'Courage', 'Kindness', 'Growth') and set an intention to make one small decision each day that honors it. This makes your values tangible.",
  "Wealth": "Create a 'Wealth Vision Board', but focus on the feelings, not just the items. How do you want to *feel*? Secure? Generous? Free? Find images that evoke those feelings to shift your mindset from scarcity to possibility.",
  "Lifestyle": "Design your ideal day. If you had a completely free day, how would you spend it? What elements can you start incorporating into your current life, even for just 15-30 minutes? This reclaims your time.",
  "Creation": "Define your 'next smallest step'. Instead of being overwhelmed by a big project, ask 'What is the absolute smallest action I can take in the next 24 hours to move this forward?' It could be sending one email or writing one paragraph.",
};