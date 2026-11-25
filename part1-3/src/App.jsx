import { useState } from 'react'

const Button = (props) => {
  return (
    <button onClick={props.onClick}>{props.text}</button>
  )
}

const Average = (props) => {
  if (props.total === 0)
    return (
      <p>average 0</p>
    )
  return (
    <p>average {(props.good * 1 - props.bad) / props.total}</p>
  )
}

const Positive = (props) => {
  if(props.good === 0)
    return (
  <p>positive 0%</p>
    )
  return (
    <p>positive {props.good / props.total * 100}%</p>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleGood = () => {
    setGood(good + 1);
  }

  const handleNeutral = () => {
    setNeutral(neutral + 1);
  }

  const handleBad = () => {
    setBad(bad + 1);
  }

  const total = good + neutral + bad;

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={handleGood} text="good" />
      <Button onClick={handleNeutral} text="neurtral" />
      <Button onClick={handleBad} text="bad" />
      <div>
        <h2>statistics</h2>
        <p>good {good}</p>
        <p>neutral {neutral}</p>
        <p>bad {bad}</p>
        <p>all {total}</p>
        <Average good={good} bad={bad} total={total} />
        <Positive good={good} total={total} />
      </div>
    </div>
  )
}

export default App;