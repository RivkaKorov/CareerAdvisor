import { useState } from 'react'
import Welcome from './components/Welcome'
import Questionnaire from './components/Questionnaire'
import Result from './components/Result'
import questions from './data/questions.json'

export default function App() {
  const [phase, setPhase] = useState('welcome')
  const [scores, setScores] = useState(null)

  return (
    <div className="app">
      <div className="card">
        {phase === 'welcome' && <Welcome onStart={() => setPhase('questions')} />}
        {phase === 'questions' && (
          <Questionnaire
            questions={questions}
            onComplete={(finalScores) => {
              setScores(finalScores)
              setPhase('result')
            }}
          />
        )}
        {phase === 'result' && <Result scores={scores} onRestart={() => { setScores(null); setPhase('welcome') }} />}
      </div>
    </div>
  )
}
