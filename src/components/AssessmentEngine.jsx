import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, Award, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dataService } from '../lib/dataService';

/**
 * @param {{
 *  courseId: number,
 *  lessonId: string,
 *  quiz: { questions: { question: string, options: string[], correctAnswer: number }[] },
 *  onComplete: (score: number, passed: boolean) => void
 * }} props
 */
const AssessmentEngine = ({ courseId, lessonId, quiz, onComplete }) => {
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(0); // 0: Start, 1: Question, 2: Result
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const questions = quiz.questions;
  const currentQuestion = questions[currentQuestionIndex];

  const handleNext = () => {
    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);
    setSelectedOption(null);
    setHasAnswered(false);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = async (finalAnswers) => {
    setIsSubmitting(true);
    let correctCount = 0;
    finalAnswers.forEach((answer, index) => {
      if (answer === questions[index].correctAnswer) correctCount++;
    });

    const score = Math.round((correctCount / questions.length) * 100);
    const passed = score >= 80;

    if (user) {
      await dataService.submitQuizScore(user.id, courseId, lessonId, score, passed);
    }

    setResult({ score, correctCount, total: questions.length, passed });
    setCurrentStep(2);
    setIsSubmitting(false);
    if (onComplete) onComplete(score, passed);
  };

  const resetQuiz = () => {
    setCurrentStep(1);
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setHasAnswered(false);
    setAnswers([]);
    setResult(null);
  };

  if (currentStep === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 text-center border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-blue">
          <Award size={32} />
        </div>
        <h3 className="text-2xl font-bold text-brand-black dark:text-white mb-2">Knowledge Check</h3>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-sm mx-auto">
          Test your understanding of the previous lesson. You need 80% to pass.
        </p>
        <button 
          onClick={() => setCurrentStep(1)}
          className="bg-brand-blue text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform"
        >
          Start Quiz ({questions.length} Questions)
        </button>
      </div>
    );
  }

  if (currentStep === 2) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-gray-800 rounded-3xl p-10 text-center border border-gray-100 dark:border-gray-700 shadow-xl"
      >
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${result.passed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
          {result.passed ? <CheckCircle2 size={40} /> : <XCircle size={40} />}
        </div>
        <h2 className="text-3xl font-black text-brand-black dark:text-white mb-2">
          {result.passed ? 'Well Done!' : 'Keep Practicing'}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          You scored <span className="font-bold text-brand-black dark:text-white">{result.score}%</span> ({result.correctCount}/{result.total} Correct)
        </p>
        
        <div className="flex gap-4 justify-center">
          <button 
            onClick={resetQuiz}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <RotateCcw size={18} /> Retake
          </button>
          {result.passed && (
            <button className="bg-brand-blue text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity">
              Continue to Next Lesson
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden relative">
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gray-100 dark:bg-gray-700">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${(currentQuestionIndex / questions.length) * 100}%` }}
          className="h-full bg-brand-blue"
        />
      </div>

      <div className="flex justify-between items-center mb-8 pt-2">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Question {currentQuestionIndex + 1} of {questions.length}</span>
        <span className="text-xs font-black text-brand-blue bg-brand-blue/10 px-3 py-1 rounded-full">{result?.score || 0}%</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-6"
        >
          <h3 className="text-xl font-bold text-brand-black dark:text-white leading-tight">
            {currentQuestion.question}
          </h3>

          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              let btnClass = 'border-gray-50 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-200 dark:hover:border-gray-600';
              let iconClass = 'border-gray-300 dark:border-gray-600';
              
              if (hasAnswered) {
                if (currentQuestion.correctAnswer === idx) {
                  btnClass = 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 font-bold';
                  iconClass = 'border-green-500 bg-green-500 text-white';
                } else if (selectedOption === idx) {
                  btnClass = 'border-red-500 bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 font-bold';
                  iconClass = 'border-red-500 bg-red-500 text-white';
                } else {
                  btnClass = 'border-gray-50 dark:border-gray-700 text-gray-400 dark:text-gray-600 opacity-60';
                }
              }

              return (
              <button
                key={idx}
                onClick={() => {
                  if (hasAnswered) return;
                  setSelectedOption(idx);
                  setHasAnswered(true);
                }}
                disabled={hasAnswered}
                className={`w-full p-4 rounded-xl text-left font-medium transition-all border-2 ${btnClass}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 shrink-0 rounded-full border-2 flex items-center justify-center text-xs transition-colors ${iconClass}`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  {option}
                </div>
              </button>
            )})}
          </div>

          <button
            onClick={handleNext}
            disabled={!hasAnswered || isSubmitting}
            className="w-full bg-brand-black dark:bg-brand-blue text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : (
              <>
                {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                <ChevronRight size={20} />
              </>
            )}
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default AssessmentEngine;
