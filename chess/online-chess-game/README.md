# Online Chess Game

This project is an online chess game that allows players to compete against each other without the need for a central server. The game utilizes peer-to-peer (P2P) communication to facilitate real-time gameplay.

## Project Structure

- **public/index.html**: The main HTML file for the application, providing the basic structure for the game's UI.
- **public/favicon.ico**: The favicon for the website.
- **src/main.ts**: The entry point of the application, responsible for initializing the game and executing the main logic.
- **src/components/Board.tsx**: Defines the chessboard component, managing the state of the board and rendering each piece.
- **src/components/Piece.tsx**: Defines the chess piece component, containing logic for rendering and moving the pieces.
- **src/utils/p2p.ts**: Contains utility functions for P2P communication, managing the interactions between players.
- **src/types/index.ts**: Defines types and interfaces used throughout the application, including representations for the chessboard and piece states.
- **tsconfig.json**: TypeScript configuration file specifying compiler options and files to be compiled.
- **package.json**: npm configuration file listing project dependencies and scripts.

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd online-chess-game
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Start the application:
   ```
   npm start
   ```

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.