'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

const quizQuestions = [
  {
    id: 1,
    question: "What's your living situation?",
    options: [
      { letter: 'A', text: 'Apartment', score: { small: 3, medium: 2, large: 1 } },
      { letter: 'B', text: 'House with yard', score: { small: 2, medium: 3, large: 3 } },
      { letter: 'C', text: 'Farm/Rural', score: { small: 1, medium: 2, large: 3 } },
      { letter: 'D', text: 'Other', score: { small: 1, medium: 2, large: 2 } },
    ],
  },
  {
    id: 2,
    question: 'How much time can you dedicate to a pet daily?',
    options: [
      { letter: 'A', text: 'Less than 1 hour', score: { small: 3, medium: 1, large: 0 } },
      { letter: 'B', text: '1-2 hours', score: { small: 3, medium: 2, large: 1 } },
      { letter: 'C', text: '2-4 hours', score: { small: 3, medium: 3, large: 2 } },
      { letter: 'D', text: 'More than 4 hours', score: { small: 3, medium: 3, large: 3 } },
    ],
  },
  {
    id: 3,
    question: 'What is your activity level?',
    options: [
      { letter: 'A', text: 'Low (Indoor person)', score: { small: 3, medium: 2, large: 1 } },
      { letter: 'B', text: 'Moderate', score: { small: 3, medium: 3, large: 2 } },
      { letter: 'C', text: 'High (Outdoor activities)', score: { small: 2, medium: 3, large: 3 } },
      { letter: 'D', text: 'Very High (Sports/Hiking)', score: { small: 1, medium: 3, large: 3 } },
    ],
  },
  {
    id: 4,
    question: 'Do you have young children at home?',
    options: [
      { letter: 'A', text: 'Yes, young kids (0-8)', score: { small: 2, medium: 3, large: 3 } },
      { letter: 'B', text: 'Yes, older kids (8+)', score: { small: 3, medium: 3, large: 3 } },
      { letter: 'C', text: 'No children', score: { small: 3, medium: 3, large: 3 } },
      { letter: 'D', text: 'Prefer not to say', score: { small: 3, medium: 3, large: 3 } },
    ],
  },
  {
    id: 5,
    question: 'What is your pet experience level?',
    options: [
      { letter: 'A', text: 'First time', score: { small: 3, medium: 2, large: 1 } },
      { letter: 'B', text: 'Some experience', score: { small: 3, medium: 3, large: 2 } },
      { letter: 'C', text: 'Experienced', score: { small: 3, medium: 3, large: 3 } },
      { letter: 'D', text: 'Very experienced', score: { small: 3, medium: 3, large: 3 } },
    ],
  },
  {
    id: 6,
    question: 'What size pet do you prefer?',
    options: [
      { letter: 'A', text: 'Small (Under 15 lbs)', score: { small: 3, medium: 1, large: 0 } },
      { letter: 'B', text: 'Medium (15-50 lbs)', score: { small: 1, medium: 3, large: 1 } },
      { letter: 'C', text: 'Large (Over 50 lbs)', score: { small: 0, medium: 1, large: 3 } },
      { letter: 'D', text: 'No preference', score: { small: 3, medium: 3, large: 3 } },
    ],
  },
  {
    id: 7,
    question: 'How do you feel about grooming & maintenance?',
    options: [
      { letter: 'A', text: 'Minimal care only', score: { small: 3, medium: 2, large: 2 } },
      { letter: 'B', text: 'Some grooming is fine', score: { small: 3, medium: 3, large: 2 } },
      { letter: 'C', text: 'Regular grooming is okay', score: { small: 3, medium: 3, large: 3 } },
      { letter: 'D', text: 'Love grooming & styling', score: { small: 3, medium: 3, large: 3 } },
    ],
  },
  {
    id: 8,
    question: 'What matters most to you in a pet?',
    options: [
      { letter: 'A', text: 'Companionship & cuddles', score: { small: 3, medium: 3, large: 3 } },
      { letter: 'B', text: 'Playfulness & energy', score: { small: 2, medium: 3, large: 3 } },
      { letter: 'C', text: 'Independence & low-maintenance', score: { small: 3, medium: 2, large: 1 } },
      { letter: 'D', text: 'Loyalty & protection', score: { small: 1, medium: 3, large: 3 } },
    ],
  },
  {
    id: 9,
    question: 'How important is training capability?',
    options: [
      { letter: 'A', text: 'Very important', score: { small: 2, medium: 3, large: 3 } },
      { letter: 'B', text: 'Somewhat important', score: { small: 3, medium: 3, large: 3 } },
      { letter: 'C', text: 'Not very important', score: { small: 3, medium: 2, large: 2 } },
      { letter: 'D', text: 'Doesn\'t matter', score: { small: 3, medium: 2, large: 1 } },
    ],
  },
  {
    id: 10,
    question: 'What\'s your budget for pet supplies & care?',
    options: [
      { letter: 'A', text: 'Budget-friendly', score: { small: 3, medium: 1, large: 0 } },
      { letter: 'B', text: 'Moderate budget', score: { small: 3, medium: 3, large: 2 } },
      { letter: 'C', text: 'Comfortable budget', score: { small: 3, medium: 3, large: 3 } },
      { letter: 'D', text: 'No budget constraints', score: { small: 3, medium: 3, large: 3 } },
    ],
  },
];

export default function PetQuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answers, setAnswers] = useState<{ [key: number]: { letter: string; score: any } }>({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [recommendation, setRecommendation] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [showSidebar, setShowSidebar] = useState(true);

  useEffect(() => {
    if (isCompleted) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isCompleted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (letter: string, optionData: any) => {
    setSelectedAnswer(letter);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    const question = quizQuestions[currentQuestion];
    const selectedOption = question.options.find((opt) => opt.letter === selectedAnswer);

    if (selectedOption) {
      const newAnswers = {
        ...answers,
        [question.id]: { letter: selectedAnswer, score: selectedOption.score },
      };
      setAnswers(newAnswers);
      setSelectedAnswer(null);

      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        handleSubmitQuiz();
      }
    }
  };

  const handleSubmitQuiz = () => {
    let smallScore = 0;
    let mediumScore = 0;
    let largeScore = 0;

    Object.values(answers).forEach((answer: any) => {
      smallScore += answer.score.small || 0;
      mediumScore += answer.score.medium || 0;
      largeScore += answer.score.large || 0;
    });

    const max = Math.max(smallScore, mediumScore, largeScore);
    if (smallScore === max) {
      setRecommendation('Small');
    } else if (mediumScore === max) {
      setRecommendation('Medium');
    } else {
      setRecommendation('Large');
    }

    setIsCompleted(true);
  };

  const handleQuestionClick = (index: number) => {
    if (answers[quizQuestions[index].id] !== undefined) {
      setCurrentQuestion(index);
      setSelectedAnswer(null);
    }
  };

  const question = quizQuestions[currentQuestion];

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
          <div className="mb-6">
            <FaCheckCircle className="text-6xl text-emerald-500 mx-auto mb-4" />
            <h1 className="text-4xl font-black text-gray-900 mb-2">Perfect!</h1>
            <p className="text-gray-600 text-lg">Based on your answers, we recommend:</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl p-8 mb-8 border-3 border-emerald-300">
            <p className="text-gray-600 font-semibold mb-2">Your ideal pet size:</p>
            <p className="text-5xl font-black text-emerald-600 mb-2">{recommendation}</p>
            <p className="text-gray-700 text-sm">
              {recommendation === 'Small' && 'Perfect for apartments and busy lifestyles!'}
              {recommendation === 'Medium' && 'Great balance of playfulness and manageability!'}
              {recommendation === 'Large' && 'Perfect for active families and outdoor lovers!'}
            </p>
          </div>

          <div className="space-y-3">
            <Link
              href="/adopter/browse-pets"
              className="block bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl"
            >
              Browse Pets
            </Link>
            <button
              onClick={() => {
                setCurrentQuestion(0);
                setAnswers({});
                setIsCompleted(false);
                setTimeLeft(300);
                setSelectedAnswer(null);
              }}
              className="w-full border-2 border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-900 font-semibold py-3 rounded-xl transition-all"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-emerald-200/50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            href="/adopter/browse-pets"
            className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
          >
            <FaArrowLeft /> Back
          </Link>
          <h1 className="text-2xl font-black text-gray-900">Pet Personality Quiz</h1>
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm"
          >
            {showSidebar ? 'Hide' : 'Show'} Questions
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Side - Quiz */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10">
              <h2 className="text-4xl font-black text-gray-900 mb-10">
                {question.question}
              </h2>

              {/* Options */}
              <div className="space-y-4 mb-10">
                {question.options.map((option) => (
                  <button
                    key={option.letter}
                    onClick={() => handleSelectOption(option.letter, option)}
                    className={`w-full p-6 rounded-2xl text-left font-semibold transition-all transform hover:scale-102 flex items-center gap-4 ${
                      selectedAnswer === option.letter
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-xl'
                        : 'bg-gray-50 border-2 border-gray-200 hover:border-emerald-300 text-gray-900'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg ${
                        selectedAnswer === option.letter
                          ? 'bg-white/30'
                          : 'bg-gray-200'
                      }`}
                    >
                      {option.letter}
                    </div>
                    <span className="flex-1">{option.text}</span>
                    {selectedAnswer === option.letter && (
                      <FaCheckCircle className="text-2xl" />
                    )}
                  </button>
                ))}
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmitAnswer}
                disabled={!selectedAnswer}
                className="w-full sm:w-auto px-12 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-full transition-all shadow-lg hover:shadow-xl text-lg"
              >
                Submit Answer
              </button>
            </div>
          </div>

          {/* Right Side - Sidebar */}
          {showSidebar && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl shadow-2xl p-6 sticky top-24">
                {/* Timer */}
                <div className="text-center mb-8 pb-8 border-b border-gray-200">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full font-bold text-2xl mb-3 ${
                    timeLeft < 60
                      ? 'bg-red-100 text-red-600'
                      : 'bg-emerald-100 text-emerald-600'
                  }`}>
                    {formatTime(timeLeft)}
                  </div>
                  <p className="text-sm text-gray-600 font-semibold">Time Remaining</p>
                </div>

                {/* Questions List */}
                <div>
                  <h3 className="text-sm font-black text-gray-900 mb-4 flex items-center justify-between">
                    Quiz Questions List
                    <span className="text-xs text-emerald-600 font-bold">
                      {Object.keys(answers).length}/{quizQuestions.length}
                    </span>
                  </h3>

                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {quizQuestions.map((q, index) => (
                      <button
                        key={q.id}
                        onClick={() => handleQuestionClick(index)}
                        disabled={answers[q.id] === undefined && index !== currentQuestion}
                        className={`w-full text-left px-4 py-3 rounded-lg transition-all text-sm font-semibold ${
                          index === currentQuestion
                            ? 'bg-emerald-100 border-2 border-emerald-500 text-emerald-900'
                            : answers[q.id]
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>Quiz question {q.id}</span>
                          {answers[q.id] && (
                            <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
