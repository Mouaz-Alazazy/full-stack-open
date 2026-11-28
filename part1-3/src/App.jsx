import { useState } from 'react'

const Button = (props) => {
  return (
    <button onClick={props.onClick}>{props.text}</button>
  )
}

const Average = (props) => {
  if (props.props.total === 0)
    return (
      <p>average 0</p>
    )
  return (
    <p>average {(props.props.good * 1 - props.props.bad) / props.props.total}</p>
  )
}

const Positive = (props) => {
  if (props.props.good === 0)
    return (
      <p>positive 0%</p>
    )
  return (
    <p>positive {props.props.good / props.props.total * 100}%</p>
  )
}

const StatisticLine = (props) => {
  if (props.text === "average")
    return (
      <>
        <Average props={props.value} />
      </>
    )
  else if (props.text === "positive")
    return (
      <>
        <Positive props={props.value} />
      </>
    )
  else if(props.text === "good")
  return (
    <p>good {props.value}</p>
    )
  else if (props.text === "neutral")
    return (
      <p>neutral {props.value}</p>
    )
  else if (props.text === "bad")
    return (
      <p>bad {props.value}</p>
    )
  return (
    <p>all {props.value}</p>
  )
}

const Statistics = (props) => {
  const obj = {
    good: props.good,
    bad: props.bad,
    neutral: props.neutral,
    total: props.total
  }
  if (props.total === 0)
    return (
      <div>
        <h1>statistics</h1>
        <p>No feedback given</p>
      </div>
    )
  return (
    <div>
      <StatisticLine text="good" value={props.good} />
      <StatisticLine text="neutral" value={props.neutral} />
      <StatisticLine text="bad" value={props.bad} />
      <StatisticLine text="total" value={props.total} />
      <StatisticLine text="average" value={obj} />
      <StatisticLine text="positive" value={obj} />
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