import { useState } from 'react'

export default function Questionnaire({ questions, onComplete }) {
  const [index, setIndex] = useState(0)
  const [scores, setScores] = useState(
    questions[0]
      ? Object.keys(questions[0].weights).reduce((acc, key) => ({ ...acc, [key]: 0 }), {})
      : {}
  )

  const currentQuestion = questions[index]

  const handleAnswer = (isYes) => {
    const nextIndex = index + 1
    const updatedScores = isYes
      ? Object.entries(currentQuestion.weights).reduce((acc, [key, value]) => {
          acc[key] = acc[key] + value
          return acc
        }, { ...scores })
      : scores

    setScores(updatedScores)

    if (nextIndex < questions.length) {
      setIndex(nextIndex)
    } else {
      onComplete(updatedScores)
    }
  }

  return (
    <div className="question-screen">
      <div className="progress">שאלה {index + 1} מתוך {questions.length}</div>
      <h2>{currentQuestion.text}</h2>
      <div className="button-row">
        <button className="button button-primary" onClick={() => handleAnswer(true)}>כן</button>
        <button className="button button-secondary" onClick={() => handleAnswer(false)}>לא</button>
      </div>
      <p className="hint">אם ענית לא, נעבור לשאלה הבאה בלי להוסיף משקל.</p>
    </div>
  )
}
