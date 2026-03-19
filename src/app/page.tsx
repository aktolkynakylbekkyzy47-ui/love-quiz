'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Heart, Sparkles, Gift, CheckCircle2, XCircle } from 'lucide-react'

// Вопросы об отношениях - настроено для пары! 💕
const quizQuestions = [
  {
    id: 1,
    question: "Наша дата?",
    answers: ["20.02.2026", "20.02", "20.02.26"],
    hint: "День, когда всё началось... 💕"
  },
  {
    id: 2,
    question: "Как ты меня называешь?",
    answers: ["wymwygym"],
    hint: "Милое прозвище... 💗"
  },
  {
    id: 3,
    question: "Как или где мы познакомились?",
    answers: ["voleibol", "volleyball", "волейбол"],
    hint: "Спорт нас свёл... 🏐"
  },
  {
    id: 4,
    question: "Фильм, который ассоциируется у меня с тобой?",
    answers: ["gornichnaya", "горничная"],
    hint: "Романтический фильм... 🎬"
  },
  {
    id: 5,
    question: "Размер моей ноги?",
    answers: ["36", "37", "36 or 37", "36 or 37", "36-37"],
    hint: "Небольшой размерчик... 👠"
  },
  {
    id: 6,
    question: "Первое место, куда мы зашли перекусить?",
    answers: ["iu", "IU", "I.U."],
    hint: "Вкусное местечко... 🍔"
  },
  {
    id: 7,
    question: "Наша любимая актриса?",
    answers: ["anne hathaway", "anne", "hathaway", "энн хэтэуэй"],
    hint: "Красивая и талантливая... 🌟"
  },
  {
    id: 8,
    question: "Ты меня любишь?",
    answers: ["konechno", "конечно", "da", "да", "yes", "lyublyu", "люблю"],
    hint: "Самый важный вопрос... 💖"
  }
]

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answer, setAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [wrongAnswers, setWrongAnswers] = useState(0)

  const progress = ((currentQuestion) / quizQuestions.length) * 100

  const checkAnswer = () => {
    const currentQ = quizQuestions[currentQuestion]
    const userAnswer = answer.toLowerCase().trim()
    
    // Проверяем, есть ли ответ пользователя в списке правильных ответов
    const isAnswerCorrect = currentQ.answers.some(
      correctAnswer => userAnswer.includes(correctAnswer.toLowerCase()) || correctAnswer.toLowerCase().includes(userAnswer)
    )
    
    setIsCorrect(isAnswerCorrect)
    setShowResult(true)
    
    if (isAnswerCorrect) {
      setScore(score + 1)
    } else {
      setWrongAnswers(wrongAnswers + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setAnswer('')
      setShowResult(false)
      setIsCorrect(null)
      setShowHint(false)
    } else {
      setCompleted(true)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setAnswer('')
    setScore(0)
    setShowResult(false)
    setIsCorrect(null)
    setShowHint(false)
    setCompleted(false)
    setWrongAnswers(0)
  }

  // Начальный экран
  if (!completed && currentQuestion === 0 && !showResult) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-10 h-10 text-white fill-white animate-pulse" />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              Привет, любимый! 
            </CardTitle>
            <CardDescription className="text-lg text-gray-600">
              Это особенный подарок для тебя на наш первый месяц вместе 💕
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-3">
              <p className="text-gray-700">
                Ответь правильно на все вопросы о нас, и тебя ждёт сюрприз!
              </p>
              <div className="flex items-center justify-center gap-2 text-pink-600">
                <Sparkles className="w-5 h-5" />
                <span className="font-medium">Всего {quizQuestions.length} вопросов</span>
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="bg-pink-50 rounded-lg p-3">
                <span className="text-sm text-pink-600 font-medium">
                  ✍️ Отвечай на все вопросы латиницей!
                </span>
              </div>
            </div>
            <Button 
              onClick={() => setCurrentQuestion(0)}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-6 text-lg rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
            >
              <Gift className="w-5 h-5 mr-2" />
              Начать опросник
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Экран с результатом (сертификат)
  if (completed) {
    const allCorrect = score === quizQuestions.length
    
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100">
        <Card className="w-full max-w-lg shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
          <CardContent className="pt-8 pb-8">
            {allCorrect ? (
              <div className="text-center space-y-6">
                <div className="mx-auto w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <Gift className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Поздравляю! 🎉
                </h2>
                <p className="text-xl text-gray-700">
                  Ты ответил на все вопросы правильно!
                </p>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-400 rounded-2xl blur-lg opacity-30"></div>
                  <div className="relative bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-4 border-2 border-pink-200">
                    {/* Сертификат-картинка */}
                    <img 
                      src="/certificate.png" 
                      alt="Сертификат Любви" 
                      className="w-full rounded-xl shadow-lg"
                    />
                  </div>
                </div>
                <div className="bg-white/80 rounded-xl p-4 shadow-md">
                  <p className="text-lg text-pink-700 font-medium">
                    С любовью, твоя половинка 💕
                  </p>
                  <p className="text-gray-500 text-sm mt-2">
                    Один месяц счастья, и это только начало!
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-6">
                <div className="mx-auto w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <Heart className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-700">
                  Почти получилось! 
                </h2>
                <p className="text-lg text-gray-600">
                  Правильных ответов: <span className="font-bold text-pink-600">{score}</span> из {quizQuestions.length}
                </p>
                <p className="text-gray-500">
                  Но не переживай, ты всё равно самый лучший! 💕
                </p>
                <Button 
                  onClick={restartQuiz}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-4 px-8 rounded-xl shadow-lg"
                >
                  Попробовать снова
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  // Экран вопроса
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100">
      <div className="w-full max-w-md space-y-4 mb-6">
        <div className="flex justify-between items-center text-sm text-pink-600">
          <span>Вопрос {currentQuestion + 1} из {quizQuestions.length}</span>
          <span className="flex items-center gap-1">
            <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
            {score} правильных
          </span>
        </div>
        <Progress value={progress} className="h-2 bg-pink-200 [&>div]:bg-gradient-to-r [&>div]:from-pink-500 [&>div]:to-rose-500" />
      </div>

      <Card className="w-full max-w-md shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-14 h-14 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-md">
            <span className="text-2xl font-bold text-white">{currentQuestion + 1}</span>
          </div>
          <CardTitle className="text-xl font-semibold text-gray-800 pt-2">
            {quizQuestions[currentQuestion].question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!showResult ? (
            <>
              <div className="text-center mb-2">
                <span className="text-xs bg-pink-100 text-pink-600 px-3 py-1 rounded-full font-medium">
                  ✍️ Отвечай на все вопросы латиницей!
                </span>
              </div>
              <Input
                type="text"
                placeholder="Напиши свой ответ латиницей..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && answer.trim() && checkAnswer()}
                className="text-lg py-6 border-2 border-pink-200 focus:border-pink-400 focus:ring-pink-400 rounded-xl"
              />
              <div className="flex gap-2">
                <Button 
                  onClick={() => setShowHint(true)}
                  variant="outline"
                  className="flex-1 border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  Подсказка 💡
                </Button>
                <Button 
                  onClick={checkAnswer}
                  disabled={!answer.trim()}
                  className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-4 rounded-xl shadow-lg"
                >
                  Проверить
                </Button>
              </div>
              {showHint && (
                <div className="text-center text-sm text-pink-600 bg-pink-50 rounded-lg p-3 animate-pulse">
                  {quizQuestions[currentQuestion].hint}
                </div>
              )}
            </>
          ) : (
            <div className="space-y-4">
              <div className={`flex flex-col items-center py-4 rounded-xl ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-16 h-16 text-green-500 mb-2" />
                    <p className="text-lg font-semibold text-green-600">Правильно! 🎉</p>
                  </>
                ) : (
                  <>
                    <XCircle className="w-16 h-16 text-red-400 mb-2" />
                    <p className="text-lg font-semibold text-red-500">Не совсем...</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Правильный ответ: <span className="font-semibold">{quizQuestions[currentQuestion].answers[0]}</span>
                    </p>
                  </>
                )}
              </div>
              <Button 
                onClick={nextQuestion}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold py-4 rounded-xl shadow-lg"
              >
                {currentQuestion < quizQuestions.length - 1 ? 'Следующий вопрос →' : 'Узнать результат 🎁'}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
