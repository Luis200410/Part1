import { useState } from 'react'

const Button = (props) => {
    return (
        <>
            <button onClick={props.onClick}>{props.name}</button>
        </>
  )
}

const StatisticLine = ({text, value}) => {
  return(
    <tr>
      <td>{text}</td> 
      <td>{value}</td>
    </tr>
  )
}

const Statistics = ({good, neutral, bad}) => {

  const total = good + neutral + bad
  if (total === 0){
    return <p>No feedback given</p>
  }
  const avg = (good * 1 + neutral * 0 + bad * -1) / total 
  const positive = (good / total) * 100 
  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={good} />
        <StatisticLine text="neutral" value={neutral} />
        <StatisticLine text="bad" value={bad} />
        <StatisticLine text="total" value={total} />
        <StatisticLine text="average" value={avg} />
        <StatisticLine text="positive" value={`${positive} %`} />
      </tbody>
    </table>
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
       <div>
          <h1>Statistics</h1>
      </div>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </>
    
  )
}

export default App