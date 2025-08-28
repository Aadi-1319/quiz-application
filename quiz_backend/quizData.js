const quizzes = [
  {
    id: 1,
    title: "General Knowledge Quiz",
    description: "Test your general knowledge with simple MCQs!",
    questions: [
      {
        id: 1,
        question: "Which planet is known as the Red Planet?",
        options: [
          { id: 1, text: "Earth", isCorrect: false },
          { id: 2, text: "Mars", isCorrect: true },
          { id: 3, text: "Jupiter", isCorrect: false },
          { id: 4, text: "Venus", isCorrect: false }
        ]
      },
      {
        id: 2,
        question: "Who is the father of the Indian Constitution?",
        options: [
          { id: 1, text: "Mahatma Gandhi", isCorrect: false },
          { id: 2, text: "B. R. Ambedkar", isCorrect: true },
          { id: 3, text: "Jawaharlal Nehru", isCorrect: false },
          { id: 4, text: "Sardar Patel", isCorrect: false }
        ]
      },
      {
        id: 3,
        question: "What is the capital of Australia?",
        options: [
          { id: 1, text: "Sydney", isCorrect: false },
          { id: 2, text: "Melbourne", isCorrect: false },
          { id: 3, text: "Canberra", isCorrect: true },
          { id: 4, text: "Brisbane", isCorrect: false }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "JavaScript Basics",
    description: "Check your understanding of JS fundamentals.",
    questions: [
      {
        id: 4,
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
          { id: 1, text: "var", isCorrect: true },
          { id: 2, text: "int", isCorrect: false },
          { id: 3, text: "string", isCorrect: false },
          { id: 4, text: "float", isCorrect: false }
        ]
      },
      {
        id: 5,
        question: "What does NaN stand for in JavaScript?",
        options: [
          { id: 1, text: "Not a Name", isCorrect: false },
          { id: 2, text: "Not a Number", isCorrect: true },
          { id: 3, text: "New Age Number", isCorrect: false },
          { id: 4, text: "Null and Nothing", isCorrect: false }
        ]
      }
    ]
  }
];

module.exports = quizzes;
