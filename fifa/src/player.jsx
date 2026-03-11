import Card from "react-bootstrap/Card";

const Player = ({ name, team, country, age, image , jerseyNumber}) => {
    return (
    <Card style={{ width: "15rem", margin: "15px",textAlign:"center"}}>
    <Card.Img variant="top" src= {image} alt= {name}  style={{height:"250px",objectFit:"cover"}}/>
    <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text >
            Team: {team} <br />
            Country: {country} <br />
            Age: {age} <br />
            <span style={{color:"darkgreen", fontWeight:"bold" , fontSize:"20px"}}>
                Jersey : {jerseyNumber}
            </span>
        </Card.Text>
    </Card.Body>
    </Card>)};
export default Player;
//*default props//
Player.defaultProps = {
    name:"player name",
    team :"team name",
    country :"country name",
    age :0,
    image:"https://via.placeholder.com/250"
};
