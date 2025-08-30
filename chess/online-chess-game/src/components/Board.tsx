import React, { useState, useEffect } from 'react';
import Piece from './Piece';
import { ChessBoard, PieceType } from '../types';

const Board: React.FC = () => {
    const [board, setBoard] = useState<ChessBoard>(initializeBoard());
    const [selectedPiece, setSelectedPiece] = useState<PieceType | null>(null);
    const [selectedPosition, setSelectedPosition] = useState<{ row: number; col: number } | null>(null);

    useEffect(() => {
        // Initialize the board state or handle any side effects
    }, []);

    const initializeBoard = (): ChessBoard => {
        // Logic to initialize the chess board with pieces
    };

    const handlePieceClick = (piece: PieceType, position: { row: number; col: number }) => {
        if (selectedPiece) {
            // Logic to move the piece
            movePiece(selectedPosition, position);
            setSelectedPiece(null);
            setSelectedPosition(null);
        } else {
            setSelectedPiece(piece);
            setSelectedPosition(position);
        }
    };

    const movePiece = (from: { row: number; col: number } | null, to: { row: number; col: number }) => {
        if (from) {
            const newBoard = [...board];
            newBoard[to.row][to.col] = newBoard[from.row][from.col];
            newBoard[from.row][from.col] = null; // Clear the original position
            setBoard(newBoard);
        }
    };

    return (
        <div className="chess-board">
            {board.map((row, rowIndex) => (
                <div key={rowIndex} className="chess-row">
                    {row.map((piece, colIndex) => (
                        <div key={colIndex} className="chess-square" onClick={() => piece && handlePieceClick(piece, { row: rowIndex, col: colIndex })}>
                            {piece && <Piece type={piece.type} color={piece.color} />}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default Board;