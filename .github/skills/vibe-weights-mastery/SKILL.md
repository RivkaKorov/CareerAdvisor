---
name: vibe-weights-mastery
description: "Use when: understanding profession weights; modifying question weights; adding or adjusting professions; debugging score calculations; understanding how answers affect results"
---

# VibeCoding Weights Mastery

## Understanding the Weight System

The VibeCoding questionnaire uses a **weighted scoring system** to match users with professions based on their answers. Each profession receives points for "yes" answers, and the profession with the highest total score is recommended.

### How It Works

1. **Questions** in `src/data/questions.json` define four professions with assigned weights:
   - **מתמטיקה** (Mathematics)
   - **מדעים** (Sciences)
   - **גרפיקה** (Graphics/Design)
   - **תכנות** (Programming)

2. **User answers** accumulate scores:
   - "**כן**" (Yes) → Add all weights for that question to each profession
   - "**לא**" (No) → No points added; move to next question

3. **Result** displays the profession(s) with the highest combined score

### Data Structure

```json
{
  "id": 1,
  "text": "Question text in Hebrew",
  "weights": {
    "מתמטיקה": 10,
    "מדעים": 6,
    "גרפיקה": 2,
    "תכנות": 8
  }
}
```

---

## Modification Workflow

### Task: Adjust a Question's Weights

**When**: A question should favor a different profession or balance existing biases.

**Steps**:
1. Open `src/data/questions.json`
2. Locate the question by `id` or text
3. Modify the numeric values in the `weights` object
4. Run `npm test` to validate questionnaire flow still works
5. Run `npm run dev` and manually test the scoring:
   - Answer "yes" to this question only
   - Verify the result shows the intended profession

**Validation**: Total scores should increase by the modified weights for each "yes" answer.

---

### Task: Add a New Profession

**When**: You want to include a new career field (e.g., "ביולוגיה" for Biology).

**Steps**:
1. Open `src/data/questions.json`
2. For **every question**, add the new profession key to its `weights` object:
   ```json
   "weights": {
     "מתמטיקה": 10,
     "מדעים": 6,
     "גרפיקה": 2,
     "תכנות": 8,
     "ביולוגיה": 7
   }
   ```
3. Assign weight values (1–10 recommended) based on how each question relates to the new profession
4. Run `npm test` to ensure scoring logic adapts (it does automatically)
5. Run `npm run dev` and verify the Result component displays all five professions

**Validation**: 
- The Result screen shows all professions with scores
- No console errors
- Tests pass

---

### Task: Add a New Question

**When**: You want to expand the questionnaire (e.g., add a 5th question).

**Steps**:
1. Open `src/data/questions.json`
2. Add a new question object with a unique `id` and all existing professions in `weights`:
   ```json
   {
     "id": 5,
     "text": "סוג השאלה החדשה?",
     "weights": {
       "מתמטיקה": 5,
       "מדעים": 5,
       "גרפיקה": 5,
       "תכנות": 5
     }
   }
   ```
3. Adjust weight values to reflect how the question relates to each profession
4. Run `npm test` — tests should pass without modification (questionnaire handles dynamic questions)
5. Run `npm run dev` and verify:
   - Progress shows "שאלה 5 מתוך 5"
   - The new question appears
   - Answering affects final scores

**Validation**: 
- All questions display in sequence
- Scoring includes the new question's weights
- Result updates correctly

---

## Weight Balance Principles

### Consistency
- Use similar weight scales across questions (e.g., 1–10, not 1–100 and 1–10 mixed)
- Higher weight = stronger correlation to that profession

### Avoid Dominant Professions
- If one profession always gets 10 and others get 1–3, it will almost always win
- Distribute weight fairly: similar questions should have similar total weights per profession

### Test Edge Cases
- Answer "yes" to all questions → All scores compound; highest wins
- Answer "no" to all questions → All scores stay 0; Result shows "לא נמצא מקצוע מתאים"
- Mix of yes/no → Verify the right profession wins based on your weight design

---

## Scoring Logic Reference

**File**: `src/components/Questionnaire.jsx` (lines 11–23)

```javascript
const handleAnswer = (isYes) => {
  const updatedScores = isYes
    ? Object.entries(currentQuestion.weights).reduce((acc, [key, value]) => {
        acc[key] = acc[key] + value  // Add weight to profession score
        return acc
      }, { ...scores })
    : scores  // No change if "no"
  // ...
};
```

**Result Logic**: `src/components/Result.jsx` (lines 2–3)
- Sorts professions by score (highest first)
- Displays the profession(s) with the maximum score
- If tie, joins multiple professions with "ו"

---

## Validation Checklist

Before committing weight changes:

- [ ] `npm run dev` starts without errors
- [ ] App loads and displays first question
- [ ] Questionnaire flow responds to yes/no correctly
- [ ] After all answers, Result screen appears
- [ ] Final scores reflect expected weight distribution
- [ ] `npm test` passes all Playwright tests
- [ ] Browser console has no errors or warnings
- [ ] Hebrew text labels remain unchanged: `התחל`, `כן`, `לא`, `נסה שוב`
- [ ] Manual test: Answer "yes" to specific questions and verify profession scores increase by expected amounts

---

## Quick Reference: Files & Locations

| Component | File | Key Lines | Purpose |
|-----------|------|-----------|---------|
| Questions & Weights | `src/data/questions.json` | All | Define questions and profession weights |
| Scoring Logic | `src/components/Questionnaire.jsx` | 11–23 | Accumulate scores on "yes" answer |
| Result Display | `src/components/Result.jsx` | 2–3 | Determine and show winning profession |
| App Flow | `src/App.jsx` | 8–13 | Manage phases (welcome → questions → result) |

---

## Example Workflow

**Scenario**: You want programming questions to weight "תכנות" more heavily.

1. Open `src/data/questions.json`
2. Find question 4: "האם אתה רוצה לבנות פתרונות שימושיים..."
3. Change `"תכנות": 10` to `"תכנות": 12` (increase emphasis)
4. Reduce other professions slightly: `"מתמטיקה": 2`, `"מדעים": 3`, `"גרפיקה": 1`
5. Run `npm test` ✅
6. Run `npm run dev` and answer "yes" to question 4 only
7. Result should show "תכנות" with score 12

---

*Use this skill whenever you need to understand, debug, or modify the profession weight system in VibeCoding.*
