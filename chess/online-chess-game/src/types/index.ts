export type PieceType = 'pawn' | 'rook' | 'knight' | 'bishop' | 'queen' | 'king';

export interface Piece {
    type: PieceType;
    color: 'white' | 'black';
    position: { x: number; y: number };
}

export interface Board {
    squares: (Piece | null)[][];
}

export interface GameState {
    board: Board;
    currentPlayer: 'white' | 'black';
    moveHistory: Array<{ piece: Piece; from: { x: number; y: number }; to: { x: number; y: number } }>;
}