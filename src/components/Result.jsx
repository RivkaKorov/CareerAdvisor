import { calculatePercentages } from '../utils/scoreUtils'

export default function Result({ scores, onRestart }) {
  // Convert raw scores to percentages
  const percentages = calculatePercentages(scores)
  
  const sorted = Object.entries(percentages).sort((a, b) => b[1] - a[1])
  const maxScore = sorted[0]?.[1] ?? 0
  const winners = sorted.filter(([, value]) => value === maxScore).map(([key]) => key)
  const resultText = winners.length > 1 ? winners.join(' ו') : winners[0]

  const scoreRows = sorted.map(([profession, value]) => (
    <li key={profession}>
      <span>{profession}</span>
      <strong>{value.toFixed(2)}%</strong>
    </li>
  ))

  return (
    <div className="result-screen">
      <div className="badge">תוצאה</div>
      <h1>{maxScore > 0 ? `המקצוע המתאים לך הוא ${resultText}` : 'לא נמצא מקצוע מתאים'}</h1>
      <p>
        {maxScore > 0
          ? 'זהו התחום שקיבל את הציון הגבוה ביותר מהשאלון שלך.'
          : 'לא ענית בחיוב על אף שאלה, לכן לא הצלחנו למצוא תחום בולט.'}
      </p>

      <div className="score-card">
        <h3>ציון עבור כל תחום</h3>
        <ul>{scoreRows}</ul>
      </div>

      <button className="button" onClick={onRestart}>נסה שוב</button>
    </div>
  )
}
