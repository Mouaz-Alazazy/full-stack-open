import { useState } from 'react'

const Button = (props) => {
  return (
    <button onClick={props.onClick}>{props.text}</button>
  )
}

const Average = (props) => {
  if (props.props.total === 0)
    return (
      <tr>
        <td>average</td>
        <td>0</td>
      </tr>
    )
  return (
    <tr>
      <td>average</td>
      <td>{(props.props.good * 1 - props.props.bad) / props.props.total}</td>
    </tr>
  )
}

const Positive = (props) => {
  if (props.props.good === 0)
    return (
      <tr>
        <td>positive</td>
        <td>0%</td>
      </tr>
    )
  return (
    <tr>
      <td>positive</td>
      <td>{props.props.good / props.props.total * 100}%</td>
    </tr>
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
  else if (props.text === "good")
    return (
      <tr>
        <td>good</td>
        <td>{props.value}</td>
      </tr>
    )
  else if (props.text === "neutral")
    return (
      <tr>
        <td>neutral</td>
        <td>{props.value}</td>
      </tr>
    )
  else if (props.text === "bad")
    return (
      <tr>
        <td>bad </td>
        <td>{props.value}</td>
      </tr>
    )
  return (
    <tr>
      <td>all</td>
      <td>{props.value}</td>
    </tr>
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
      <h1>Statistics</h1>
      <table>
        <thead>
          <StatisticLine text="good" value={props.good} />
        </thead>
        <tbody>
          <StatisticLine text="neutral" value={props.neutral} />
          <StatisticLine text="bad" value={props.bad} />
          <StatisticLine text="total" value={props.total} />
        </tbody>
        <tfoot>
          <StatisticLine text="average" value={obj} />
          <StatisticLine text="positive" value={obj} />
        </tfoot>
      </table>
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