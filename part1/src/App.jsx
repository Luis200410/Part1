import { useState } from 'react'

const Button = (props) => {
    return (
        <>
            <button onClick={props.onClick}>{props.name}</button>
        </>
  )
}

const Statistics = ({good, neutral, bad}) => {

  const total = good + neutral + bad
  const avg = total > 0 ? (good * 1 + neutral * 0 + bad * -1) / total : 0
  const positive = total > 0 ? (good / total) * 100 : 0
  return (
    <>
      <div>
          <h1>Statistics</h1>
      </div>
      <div>
        <p>good {good}</p>
        <p>neutral {neutral}</p>
        <p>bad {bad}</p>
        <p>Total {total}</p>
        <p>average {avg}</p>
        <p>positive {positive} %</p>
      </div>
    </>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGoodClicks = () => {
    setGood(good+1)
  }

  const handleNeutralClicks = () => {
    setNeutral(neutral+1)
  }

  const handleBadClicks = () => {
    setBad(bad+1)
  }

  

  return (
    <>
      <div>
          <h1>Give Feedback</h1>
      </div>
      <div>
        <Button name="good" onClick={handleGoodClicks}/>
        <Button name="neutral" onClick={handleNeutralClicks}/>
        <Button name="bad" onClick={handleBadClicks}/>
      </div>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </>
    
  )
}

export default App