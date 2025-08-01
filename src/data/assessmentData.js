// src/data/assessmentData.js

// --- 1. FINALIZED AREA DATA (with Explanations for Tooltips) ---
export const FULFILMENT_AREAS_DATA = [
  { 
    name: "Self Connection",
    icon: "🧘",
    description: "Your relationship with yourself; self-awareness, self-love, and self-acceptance.",
    explanation: "This area measures the quality of your inner world—how you speak to yourself, understand your emotions, and make intentional space for your own being.",
    minLabel: "Disconnected",
    maxLabel: "Full Expression",
    alignmentText: {
      high: "A high score indicates a strong, compassionate relationship with yourself. You listen to your needs and honour your inner truth.",
      low: "A low score suggests an opportunity to work on self-awareness and reduce self-criticism. It's about understanding your desires and needs, honouring your self/soul."
    }
  },
  { 
    name: "Connection to Others",
    icon: "🤝",
    description: "The quality of your relationships with family, friends, and community.",
    explanation: "This measures your sense of belonging and the quality of your relational bonds, focusing on feelings of safety, support, and being truly seen by others.",
    minLabel: "Isolated",
    maxLabel: "Fully Supported",
    alignmentText: {
        high: "Your score reflects strong, supportive, and meaningful connections with others. You give and receive support freely.",
        low: "A low score can indicate feelings of loneliness or strained relationships. The focus here is on nurturing your social wellness."
    }
  },
  { 
    name: "Physical Vitality",
    icon: "❤️‍🩹",
    description: "Your physical health, energy levels, nutrition, and exercise.",
    explanation: "This measures the objective performance of your body's systems—your daily energy levels, your ability to handle physical stress, and your recovery.",
    minLabel: "Depleted",
    maxLabel: "Vibrant",
    alignmentText: {
        high: "You have a great handle on your physical health, feeling energized and vibrant through consistent, healthy habits.",
        low: "This suggests your body may be asking for more attention through better nutrition, more consistent movement, or restorative rest."
    }
  },
  { 
    name: "Mental Alignment",
    icon: "🧠",
    description: "Your mental sharpness, focus, and emotional well-being.",
    explanation: "This measures the quality and control of your mind, including your ability to direct focus, maintain discipline, and operate from a state of presence.",
    minLabel: "Cluttered",
    maxLabel: "Clear & Focused",
    alignmentText: {
        high: "Your thoughts are generally clear, focused, and calm. You navigate emotional states with a sense of stability and understanding.",
        low: "A low score points to feelings of mental clutter, stress, or being overwhelmed. The goal is to create more inner peace and focus."
    }
  },
  { 
    name: "Spiritual Alignment",
    icon: "✨",
    description: "Your connection to a higher purpose, values, and inner peace.",
    explanation: "This measures your connection to your inner truth and highest potential. It's about living a life guided by core values and a sense of authentic purpose.",
    minLabel: "Off-path",
    maxLabel: "In Flow",
    alignmentText: {
        high: "You feel a strong alignment with your values and on the path to your potential. You may experience synchronicity, chance meetings and a profound sense of purpose plus a deep inner peace.",
        low: "This may indicate a feeling of being adrift or disconnected from your 'why'. This is a opportunity to reflect and reconnect with your inner truth."
    }
  },
  { 
    name: "Wealth",
    icon: "💰",
    description: "Your financial health, abundance, and relationship with money.",
    explanation: "This measures your holistic relationship with wealth—how it flows to you, the security it provides, and your confidence in a prosperous future.",
    minLabel: "Scarcity",
    maxLabel: "Abundant",
    alignmentText: {
        high: "Your relationship with money is healthy. You feel secure and see wealth as a tool for a fulfilling life, not a source of stress.",
        low: "This score points to financial stress or a scarcity mindset. Improving this area is about building both a practical plan and a mindset of abundance."
    }
  },
  { 
    name: "Lifestyle",
    icon: "🏡",
    description: "Your daily routines, home environment, and work-life balance.",
    explanation: "This measures the degree to which your daily life is intentionally designed for freedom, fulfillment, and personal enjoyment, including hobbies, travel, and adventure.",
    minLabel: "Chaotic",
    maxLabel: "Intentional",
    alignmentText: {
        high: "Your daily life, from your home to your schedule, is intentionally designed to support your well-being and goals.",
        low: "This suggests your current routines or environment may be draining you. The focus is on making small, intentional changes to your daily life."
    }
  },
  { 
    name: "Creation",
    icon: "🎨",
    description: "Your creative expression, hobbies, and sense of contribution to the world.",
    explanation: "This measures how you channel your energy into the world, whether through creative expression, entrepreneurial pursuits, service, or other passionate projects.",
    minLabel: "Stagnant",
    maxLabel: "Flowing",
    alignmentText: {
        high: "You are actively channeling your energy and fulfillment into a project, role, or pursuit that feels meaningful and impactful.",
        low: "A low score may mean you feel your potential is untapped. The opportunity is to find a focus to bring something deeper into the world."
    }
  },
];

// --- 2. FINALIZED QUESTIONS (Based on your new definitions) ---
export const ACTUAL_ASSESSMENT_QUESTIONS = {
  "Self Connection": [
      { 
        type: 'slider', 
        question: "Where would you place your feelings toward yourself?", 
        minLabel: "I feel like a bad person, flawed or unworthy",
        maxLabel: "I feel that I am a genuinely good hearted person, worthy of love and respect"
      },
      { 
        type: 'mcq', 
        question: "How often do you create space for yourself (reflection, stillness, solitude, downtime)?", 
        options: [
          "I avoid being alone or still — it feels uncomfortable", 
          "I only make space when I crash or burn out", 
          "I try to make time when I can, but it’s inconsistent", 
          "I intentionally create regular space to be with myself"
        ], 
        values: [2.5, 5, 7.5, 10] 
      },
      { 
        type: 'slider', 
        question: "How well do you understand your emotions and their origins?", 
        minLabel: "I get triggered, stressed or emotional and don’t know why",
        maxLabel: "I can name what I feel and understand what’s driving it clearly"
      },
      { 
        type: 'mcq', 
        question: "When considering your wants, needs, or desires...", 
        options: [
          "I usually only realise them when others suggest it", 
          "I sometimes realise later that something matters to me", 
          "I can feel what I want within myself over time", 
          "I sense what I need or desire quickly and trust that feeling"
        ], 
        values: [2.5, 5, 7.5, 10] 
      }
    ],
  "Connection to Others": [
    { type: 'slider', question: "To what degree do you feel others will be there for you when you truly need them (Support)?", minLabel: "I feel I have to handle everything alone", maxLabel: "I have a rock-solid support system" },
    { type: 'slider', question: "How well do you feel seen and understood by the people closest to you (Seen)?", minLabel: "I feel fundamentally misunderstood", maxLabel: "I feel deeply seen and accepted for who I am" },
    { type: 'slider', question: "How safe do you feel to be your most authentic, vulnerable self with others (Safety)?", minLabel: "I always have my guard up", maxLabel: "I can be completely open and authentic" },
  ],
  "Physical Vitality": [
     { type: 'slider', question: "Do you wake up feeling energized and ready to take on the day?", minLabel: "Struggling to get out of bed, need caffeine immediately", maxLabel: "Wake up naturally feeling refreshed and ready" },
     { type: 'slider', question: "Does your energy last the whole day until you are ready for bed?", minLabel: "I experience a significant afternoon crash", maxLabel: "I have high-quality, sustained energy all day" },
     { type: 'slider', question: "How well do you recover from physical activity and exertion?", minLabel: "Sore for days, takes a long time to bounce back", maxLabel: "Recover effortlessly and quickly feel stronger" },
  ],
  "Mental Alignment": [
     { type: 'slider', question: "How would you rate your ability to direct and sustain your focus on a single task (Focus)?", minLabel: "Easily distracted, constantly multitasking", maxLabel: "Can enter deep focus for extended periods" },
     { type: 'slider', question: "How would you rate your ability to consciously shape your mindset and habits (Discipline)?", minLabel: "I feel like a slave to my impulses and old patterns", maxLabel: "I am the disciplined architect of my mind" },
     { type: 'slider', question: "How often do you feel you are in the 'driver's seat' of your mind, rather than being controlled by thoughts (Presence)?", minLabel: "My mind is always racing and in control", maxLabel: "I feel a calm, centered awareness behind my thoughts" },
  ],
  "Spiritual Alignment": [
    { type: 'slider', question: "How aligned do you feel you are with the path to your highest potential?", minLabel: "Completely off-track and lost", maxLabel: "Living in direct alignment with my highest path" },
    { type: 'mcq', question: "Are you committed to living in alignment with your core values, even when it's difficult?", options: ["I'm not sure what my values are", "I know them, but often compromise", "I try my best to live by them", "My values are my non-negotiable guide"], values: [2.5, 5, 7.5, 10] },
    { type: 'slider', question: "Considering in general, how well do you operate from a place of authenticity vs. reactivity?", minLabel: "Almost always reacting emotionally", maxLabel: "Almost always acting from calm intention" },
  ],
  "Wealth": [
    { type: 'slider', question: "How do you feel about your ability to acquire the wealth you need?", minLabel: "It feels incredibly hard and is a constant struggle", maxLabel: "It flows to me with ease when I am aligned" },
    { type: 'slider', question: "How secure and optimistic do you feel about your financial future?", minLabel: "Very worried and uncertain about the future", maxLabel: "Confident and secure, with many options" },
    { type: 'slider', question: "How much freedom do your current finances provide you to make life choices?", minLabel: "I feel trapped and have very few options", maxLabel: "I have the freedom to choose my path" },
  ],
  "Lifestyle": [
    { type: 'slider', question: "How much freedom do you have to choose how you spend your time on a daily basis?", minLabel: "My schedule is completely dictated by others", maxLabel: "I am the master of my own schedule" },
    // THIS IS THE LINE WITH THE FIX
    { type: 'mcq', question: "Are you actively and consistently making time for hobbies, travel, fun, and adventure?", options: ["None at all", "Rarely, it feels like a luxury", "Sometimes, but I wish it were more", "Yes, these are integral parts of my life"], values: [2.5, 5, 7.5, 10] },
  ],
  "Creation": [
    { type: 'mcq', question: "Do you have a clear passion (a project, business, service, etc.) that you feel energized from focusing on?", options: ["No, I'm still searching for my passion", "I have some ideas but no clear focus", "I have a passion but don't give it energy", "Yes, I have a clear passion I actively pursue"], values: [2.5, 5, 7.5, 10] },
    { type: 'slider', question: "How much of your available energy are you channeling into this passion?", minLabel: "Almost none, it's just a thought", maxLabel: "It receives my dedicated, focused energy" },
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
