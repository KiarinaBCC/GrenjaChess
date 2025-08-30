import React from 'react';
import ReactDOM from 'react-dom';
import Board from './components/Board';

const App = () => {
    return (
        <div>
            <h1>オンラインチェスゲーム</h1>
            <Board />
        </div>
    );
};

ReactDOM.render(<App />, document.getElementById('root'));