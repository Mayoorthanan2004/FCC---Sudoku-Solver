# Sudoku Solver

## Overview
A Sudoku puzzle solver application built with Node.js and Express. Users can input Sudoku puzzles, check value placements, and solve complete puzzles.

## Project Structure
- `server.js` - Main Express server entry point
- `controllers/` - Sudoku solving logic and puzzle strings
- `routes/` - API routes for solving and checking puzzles
- `views/` - HTML templates
- `public/` - Static assets (CSS, client-side JS)
- `tests/` - Unit and functional tests

## Running the Application
- **Development**: `npm start` (uses nodemon for auto-reload)
- **Testing**: `npm test`

## Configuration
- Port: 5000 (configured via PORT environment variable)
- Server binds to 0.0.0.0 for Replit compatibility

## API Endpoints
- `POST /api/solve` - Solve a sudoku puzzle
- `POST /api/check` - Check if a value placement is valid
