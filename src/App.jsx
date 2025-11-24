import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Joke from './joke'
import jokesData from './JokesData'

function App() {
  const jokeElement = jokesData.map(joke => {
    return <Joke key={joke.id}
            {...joke} />
  })
  return (
    <main>
      {jokeElement}
    </main>
  )
}

export default App
