import React from 'react';
import Player from './playerlayer';
import players from './players';

const PlayersList = () => {
    const containerStyle = {
        display: 'flex'
        // flexwrap: 'wrap',
        // justifyContent: 'center',
        // padding: '20px'
    };

    return (
        <div style={containerStyle}>
            {players.map((player,index) =>(
                <player key={index} {...player} />
            ))}
        </div>
    );
};

export default PlayersList;