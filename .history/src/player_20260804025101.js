import React from 'react';
import Card from 'react-bootstrap/Card';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {

    // Inline style for card component
const cardStyle = {
    width: '18rem',
    margin: '15px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
    borderRadius: '10px',
    overflow: 'hidden'
};

const imgStyle = {
    height: '220px',
    objectFit: 'cover'
};

return (
    <Card style={cardStyle}>
        <Card.Img variant="top" src={imageUrl} alt={name} style={imgStyle} />
        <Card.Body>
            <Card.Title className="fw-bold">{name}</Card.Title>
            <Card.Text>
                <strong>Team:</strong> {team} <br/>
                <strong>Nationality:</strong> {nationality} <br/>
                <strong>Jersey Number:</strong> #{jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
    );
};
//default props definition
Player.defaultProps = {
  name: "Unknown Player",
  team: "Free Agent",
  nationality: "Global",
  jerseyNumber: 0,
  age: 20,
  imageUrl: "https://via.placeholder.com/150"
};

export default Player;