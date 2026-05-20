import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  return (
    <>
       <div class="game-container">

        <h1>Guess The Number</h1>
        <p class="subtitle">Guess a number between <strong>1 and 100</strong> You only have 10 Attempts to guess correct
            one</p>

            <form class="block">
        <div class="input-box">
            <input type="number" id="guessInput" name="mello" placeholder="Enter your guess" min="1" max="100" />
            <button name="mello" id="btn">Submit</button>
        </div>
        </form>

        <p id="message"></p>

        <div class="game-info">

            <div class="info-box">
                <h3>Previous Guesses</h3>
                <p id="previousGuesses">—</p>
            </div>

            <div class="info-box">
                <h3>Guesses Remaining</h3>
                <p id="remainingGuesses">10</p>
            </div>

        </div>

        <button id="restartGame" class="hidden">Restart Game</button>

    </div>

    </>
  )
}

export default App
