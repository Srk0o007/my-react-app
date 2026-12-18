export default function GameOver({ winner, onRestart }) {

    return (
        <div id="game-over">
            <h2>Game Over</h2>
            {winner && <p> {winner} win the match</p>}
            {!winner && <p>it's draw </p>}
            <p>
                <button onClick={onRestart} type='button'> Rematch </button>
            </p>
        </div>
    )

}