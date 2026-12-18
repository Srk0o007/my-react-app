import React, { useState } from 'react'
import Player from './components/Player';
import GameBoard from './components/Game-board';
import Logs from './components/Logs';
import GameOver from './components/Gameover';
import { WINNING_COMBINATIONS } from './winning-combinations';

const Players = {
  X: 'Player 1',
  O: 'Player 2'
}

const initialGameBorad = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];

function derivedActiveState(gameTurns) {
  let currentPlayer = 'X';

  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;

}

function deriveWinnerFunction(gameBoard, players) {
  let winner;

  for (const combination of WINNING_COMBINATIONS) {

    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSqureSymbol = gameBoard[combination[2].row][combination[2].column];

    if (firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSqureSymbol) {

      winner = players[firstSquareSymbol];
    }
  }

  return winner;
}

function deriveGameBoard(gameTurns) {
  let gameBoard = initialGameBorad.map((row) => [...row]);

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;

  }

  return gameBoard;
}
function App() {
  const [players, setPlayer] = useState({ Players })
  const [gameTurns, setGameturns] = useState([]);
  const currentPlayer = derivedActiveState(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns)
  const winner = deriveWinnerFunction(gameBoard, players);
  const hasDraw = gameTurns.length === 9 && !winner;

  function handleSelectsquare(rowIndex, colIndex) {

    setGameturns((previousTurns) => {

      const currentPlayer = derivedActiveState(previousTurns);
      const updateTurns = [{ square: { row: rowIndex, col: colIndex }, player: currentPlayer }, ...previousTurns,];

      return updateTurns;

    });
  }

  function handleRestart() {
    setGameturns([]);
  }

  function handlePlayerNameChange(symbol, newName) {

    setPlayer(previousTurns => {
      return {
        ...previousTurns,
        [symbol]: newName
      };

    });
  }

  return (
    <>
      <main>
        <div className="game-board" id="game-container">
          <ol id="players" className='highlight-player'>
            <Player initialName={Players.X} onChangeName={handlePlayerNameChange} symbol="X" isActive={currentPlayer === 'X'} />
            <Player initialName={Players.O} onChangeName={handlePlayerNameChange} symbol="O" isActive={currentPlayer === 'O'} />
          </ol>

          {(winner || hasDraw) && <GameOver winner={winner} onRestart={handleRestart} />}
          <GameBoard onSelectSquare={handleSelectsquare} board={gameBoard} />

        </div>
        <Logs turns={gameTurns} />
      </main>
    </>
  )
}

export default App
