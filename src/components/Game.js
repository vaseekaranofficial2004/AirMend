import { Component } from 'react';
import "./game.css";
class Game extends Component{
    render(){
        return(
          <>
            <div id='Centertext'>
                <h1>This is Game Title</h1>
                <h3>This is the Description of the game. It will provide a short and crisp info about the game so it informs and intrigues the players.</h3>
                <button className='start-button' role="button">Start Game</button>
            </div>
            <div id="instructions">
                <h1>How to Play</h1>            
                <p>
                    
                </p>
            </div>
        
        </>      
        );
    }
}
export default Game;