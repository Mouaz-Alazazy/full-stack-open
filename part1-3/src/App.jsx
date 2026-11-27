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
  if (props.good === 0)
    return (
      <p>positive 0%</p>
    )
  return (
    <p>positive {props.good / props.total * 100}%</p>
  )
}

const StatisticLine = (props) => {
  if (props.text === "average")
    return (
      <>
        <Average props={props} />
      </>
    )
  else if (props.text === "positive")
    return (
      <>
        <Positive props={props} />
      </>
    )
  return (
    <Button props={props} />
  )
}

const Statistics = (props) => {
  if (props.total === 0)
    return (
      <div>
        <h1>statistics</h1>
        <p>No feedback given</p>
      </div>
    )
  return (
    <div>
      <h1>statistics</h1>
      <p>good {props.good}</p>
      <p>neutral {props.neutral}</p>
      <p>bad {props.bad}</p>
      <p>all {props.total}</p>
      <Average good={props.good} bad={props.bad} total={props.total} />
      <Positive good={props.good} total={props.total} />
    </div>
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
      <Statistics
        good={good}
        bad={bad}
        neutral={neutral}
        total={total}
      />
    </div>
  )
}

export default App;