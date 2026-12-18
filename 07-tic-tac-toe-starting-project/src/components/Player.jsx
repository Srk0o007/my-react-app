import { useState } from "react";

export default function Player({ initialName, symbol, isActive, onChangeName }) {
    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setEditing] = useState(false);

    const handleClick = () => {
        setEditing((editing) => !editing);

        if (isEditing) {
            onChangeName(symbol, playerName);
        }
    }

    function handleOnchange(event) {
        setPlayerName(event.target.value);
    }

    let editablePlayerName = <span className="player-name"> {playerName} </span>

    if (isEditing) {
        editablePlayerName = <input type="text" required value={playerName} onChange={handleOnchange} />
    }

    return (
        <li className={isActive ? 'active' : undefined}>
            <span className="player">
                {editablePlayerName}

                <span className="player-symbol"> {symbol} </span>
                <button className="edit" onClick={handleClick}>{isEditing ? 'Save' : 'Edit'}</button>
            </span>
        </li>
    );
}