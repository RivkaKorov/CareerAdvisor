export default function Welcome({ onStart }) {
  return (
    <div className="welcome-screen">
      <div className="badge">בחירת מקצוע</div>
      <h1>איזה מקצוע מתאים לך?</h1>
      <p>ענה על 4 שאלות פשוטות ב־כן או לא, ואנחנו נמליץ על התחום שהכי מתאים לך לפי המשקלים.</p>
      <button className="button" onClick={onStart}>התחל</button>
    </div>
  )
}
