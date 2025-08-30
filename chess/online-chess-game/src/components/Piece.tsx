import React from 'react';

interface PieceProps {
    type: string;
    color: 'white' | 'black';
    position: { x: number; y: number };
    onClick: () => void;
}

const Piece: React.FC<PieceProps> = ({ type, color, position, onClick }) => {
    const pieceStyle = {
        position: 'absolute',
        left: `${position.x * 100}px`,
        top: `${position.y * 100}px`,
        cursor: 'pointer',
        color: color === 'white' ? 'white' : 'black',
    };

    return (
        <div style={pieceStyle} onClick={onClick}>
            {type}
        </div>
    );
};

export default Piece;