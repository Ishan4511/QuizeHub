require('dotenv').config({ path: __dirname + '/../.env' });
const mongoose = require('mongoose');
const Question = require('../models/Question');
const connectDB = require('../config/db');

const physicsQuestions = [
  {
    question: "What is the SI unit of force?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    answer: 1,
    explanation: "The SI unit of force is Newton (N), named after Sir Isaac Newton.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "The acceleration due to gravity on Earth is approximately:",
    options: ["9.8 m/s\u00B2", "10 m/s", "9.8 m/s", "10 km/s\u00B2"],
    answer: 0,
    explanation: "The acceleration due to gravity on Earth is approximately 9.8 m/s\u00B2.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "Which law states that 'For every action, there is an equal and opposite reaction'?",
    options: ["First law of motion", "Second law of motion", "Third law of motion", "Law of gravitation"],
    answer: 2,
    explanation: "Newton's Third Law of Motion states that for every action, there is an equal and opposite reaction.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "What is the formula for calculating work done?",
    options: ["Force \u00D7 Distance", "Mass \u00D7 Velocity", "Force \u00D7 Time", "Mass \u00D7 Acceleration"],
    answer: 0,
    explanation: "Work = Force \u00D7 Distance (W = F \u00D7 d), when force is applied in the direction of displacement.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "The SI unit of energy is:",
    options: ["Newton", "Watt", "Joule", "Pascal"],
    answer: 2,
    explanation: "The SI unit of energy is Joule (J), which equals one Newton-meter.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "Sound travels fastest in:",
    options: ["Vacuum", "Air", "Water", "Solids"],
    answer: 3,
    explanation: "Sound travels fastest in solids because particles are closely packed, allowing vibrations to transfer quickly.",
    category: "Physics",
    difficulty: "medium"
  },
  {
    question: "The formula for kinetic energy is:",
    options: ["mgh", "\u00BDmv\u00B2", "mv", "F \u00D7 d"],
    answer: 1,
    explanation: "Kinetic Energy = \u00BD \u00D7 mass \u00D7 velocity\u00B2 (KE = \u00BDmv\u00B2)",
    category: "Physics",
    difficulty: "medium"
  },
  {
    question: "What is the SI unit of power?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    answer: 2,
    explanation: "The SI unit of power is Watt (W), which equals one Joule per second.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "The formula for calculating momentum is:",
    options: ["Mass \u00D7 Velocity", "Force \u00D7 Time", "Mass \u00D7 Acceleration", "Force \u00D7 Distance"],
    answer: 0,
    explanation: "Momentum = Mass \u00D7 Velocity (p = mv)",
    category: "Physics",
    difficulty: "medium"
  },
  {
    question: "Which of the following is a scalar quantity?",
    options: ["Force", "Velocity", "Displacement", "Speed"],
    answer: 3,
    explanation: "Speed is a scalar quantity (has only magnitude), while force, velocity, and displacement are vector quantities.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "The law of conservation of energy states that:",
    options: ["Energy can be created", "Energy can be destroyed", "Energy can neither be created nor destroyed", "Energy always increases"],
    answer: 2,
    explanation: "The law of conservation of energy states that energy can neither be created nor destroyed, only transformed from one form to another.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "What is the frequency of sound that humans can hear?",
    options: ["0-20 Hz", "20-20,000 Hz", "20,000-40,000 Hz", "Above 40,000 Hz"],
    answer: 1,
    explanation: "Humans can hear sounds in the frequency range of 20 Hz to 20,000 Hz (20 kHz).",
    category: "Physics",
    difficulty: "medium"
  },
  {
    question: "The potential energy of an object depends on:",
    options: ["Its mass only", "Its height only", "Its mass, height, and gravity", "Its velocity"],
    answer: 2,
    explanation: "Potential Energy = mass \u00D7 gravity \u00D7 height (PE = mgh)",
    category: "Physics",
    difficulty: "medium"
  },
  {
    question: "What is the speed of light in vacuum?",
    options: ["3 \u00D7 10\u2078 m/s", "3 \u00D7 10\u2076 m/s", "3 \u00D7 10\u2075 m/s", "3 \u00D7 10\u2077 m/s"],
    answer: 0,
    explanation: "The speed of light in vacuum is approximately 3 \u00D7 10\u2078 m/s (300,000 km/s).",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "According to Newton's second law, F = ma. What does 'a' represent?",
    options: ["Area", "Acceleration", "Amplitude", "Angle"],
    answer: 1,
    explanation: "In F = ma, 'a' represents acceleration. Force equals mass times acceleration.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "What is the SI unit of pressure?",
    options: ["Newton", "Joule", "Pascal", "Watt"],
    answer: 2,
    explanation: "The SI unit of pressure is Pascal (Pa), which equals one Newton per square meter.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "The wavelength of visible light ranges from:",
    options: ["400-700 nm", "100-400 nm", "700-1000 nm", "1-100 nm"],
    answer: 0,
    explanation: "Visible light has wavelengths ranging from approximately 400 nm (violet) to 700 nm (red).",
    category: "Physics",
    difficulty: "hard"
  },
  {
    question: "What type of energy does a compressed spring possess?",
    options: ["Kinetic energy", "Potential energy", "Thermal energy", "Chemical energy"],
    answer: 1,
    explanation: "A compressed spring possesses elastic potential energy, which is stored due to its deformation.",
    category: "Physics",
    difficulty: "medium"
  },
  {
    question: "The SI unit of electric current is:",
    options: ["Volt", "Ampere", "Ohm", "Coulomb"],
    answer: 1,
    explanation: "The SI unit of electric current is Ampere (A), named after Andr\u00E9-Marie Amp\u00E8re.",
    category: "Physics",
    difficulty: "easy"
  },
  {
    question: "What is the principle behind hydraulic machines?",
    options: ["Archimedes' principle", "Pascal's law", "Bernoulli's principle", "Newton's law"],
    answer: 1,
    explanation: "Hydraulic machines work on Pascal's law, which states that pressure applied to a confined fluid is transmitted equally in all directions.",
    category: "Physics",
    difficulty: "hard"
  }
];

const seedQuestions = async () => {
  try {
    await connectDB();
    await Question.deleteMany({});
    await Question.insertMany(physicsQuestions);
    console.log(`Seeded ${physicsQuestions.length} physics questions successfully!`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding questions:', error);
    process.exit(1);
  }
};

seedQuestions();
