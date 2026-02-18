
import { Question } from './types';

export const INITIAL_QUESTIONS: Question[] = [
  // PYTHON
  {
    id: 'py-1',
    language: 'Python',
    question: "What is the output of the following list comprehension?",
    codeSnippet: "nums = [1, 2, 3]\nprint([x * x for x in nums if x % 2 != 0])",
    options: ["[1, 4, 9]", "[1, 9]", "[4]", "[1, 4]"],
    correctAnswer: 1,
    explanation: "The filter 'if x % 2 != 0' keeps only odd numbers (1 and 3). Squaring them yields [1, 9].",
    difficulty: 'easy'
  },
  {
    id: 'py-2',
    language: 'Python',
    question: "How does Python's Global Interpreter Lock (GIL) affect multi-threaded programs?",
    options: [
      "It allows true parallel execution of threads on multiple CPU cores.",
      "It prevents multiple threads from executing Python bytecodes at once.",
      "It only affects multi-processing, not multi-threading.",
      "It automatically synchronizes all shared variables."
    ],
    correctAnswer: 1,
    explanation: "The GIL is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecodes at once even on multi-core systems.",
    difficulty: 'hard'
  },
  // JAVASCRIPT
  {
    id: 'js-1',
    language: 'JavaScript',
    question: "What will be the value of 'result'?",
    codeSnippet: "const result = [] == ![];",
    options: ["true", "false", "undefined", "TypeError"],
    correctAnswer: 0,
    explanation: "Both sides coerce to 0. ![] is false (which is 0), and [] is an object that coerces to an empty string, which then coerces to 0.",
    difficulty: 'hard'
  },
  {
    id: 'js-2',
    language: 'JavaScript',
    question: "Which hook should be used to perform side effects in a functional component?",
    options: ["useState", "useContext", "useEffect", "useMemo"],
    correctAnswer: 2,
    explanation: "useEffect is specifically designed for side effects like API calls, subscriptions, or manual DOM manipulations.",
    difficulty: 'easy'
  },
  // JAVA
  {
    id: 'java-1',
    language: 'Java',
    question: "Which keyword is used to prevent a method from being overridden?",
    options: ["static", "final", "abstract", "volatile"],
    correctAnswer: 1,
    explanation: "The 'final' keyword when applied to a method prevents any subclass from overriding it.",
    difficulty: 'easy'
  },
  {
    id: 'java-2',
    language: 'Java',
    question: "What is the purpose of the 'volatile' keyword in Java?",
    options: [
      "To ensure a variable is stored in the CPU cache.",
      "To guarantee atomicity of compound operations.",
      "To ensure that changes to a variable are always visible to other threads.",
      "To prevent a variable from being serialized."
    ],
    correctAnswer: 2,
    explanation: "The 'volatile' keyword ensures visibility of changes to variables across threads by forcing reads/writes to main memory.",
    difficulty: 'medium'
  },
  // C++
  {
    id: 'cpp-1',
    language: 'C++',
    question: "What is the difference between 'std::vector::reserve()' and 'std::vector::resize()'?",
    options: [
      "reserve changes capacity; resize changes both size and capacity (and initializes elements).",
      "resize only changes capacity; reserve changes size.",
      "There is no difference; they are aliases.",
      "reserve is for stack allocation; resize is for heap allocation."
    ],
    correctAnswer: 0,
    explanation: "reserve() allocates memory but doesn't change the vector's size. resize() changes the actual number of elements in the vector.",
    difficulty: 'medium'
  },
  {
    id: 'cpp-2',
    language: 'C++',
    question: "What is RAII (Resource Acquisition Is Initialization)?",
    options: [
      "A pattern where resources are manually freed at the end of main().",
      "A technique where resource lifecycle is tied to object lifetime (constructor/destructor).",
      "An initialization style for static variables.",
      "A garbage collection algorithm used in C++20."
    ],
    correctAnswer: 1,
    explanation: "RAII ensures that resources (memory, file handles, locks) are released when the object owning them goes out of scope.",
    difficulty: 'hard'
  }
];

export const LANGUAGES: { name: string; icon: string; color: string }[] = [
  { name: 'JavaScript', icon: 'JS', color: 'text-yellow-400 bg-yellow-400/10' },
  { name: 'Python', icon: 'PY', color: 'text-blue-400 bg-blue-400/10' },
  { name: 'Java', icon: 'JV', color: 'text-red-400 bg-red-400/10' },
  { name: 'C++', icon: 'C+', color: 'text-indigo-400 bg-indigo-400/10' },
];
