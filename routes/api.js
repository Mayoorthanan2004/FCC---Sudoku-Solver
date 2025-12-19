"use strict";

const SudokuSolver = require("../controllers/sudoku-solver.js");

module.exports = function (app) {
  let solver = new SudokuSolver();

  app.post("/api/solve", (req, res) => {
    const { puzzle } = req.body;
    if (!puzzle) return res.json({ error: "Required field missing" });

    const result = solver.solve(puzzle);
    return res.json(result);
  });

  app.post("/api/check", (req, res) => {
    const { puzzle, coordinate, value } = req.body;

    if (!puzzle || !coordinate || !value)
      return res.json({ error: "Required field(s) missing" });

    if (/[^1-9.]/g.test(puzzle))
      return res.json({ error: "Invalid characters in puzzle" });

    if (puzzle.length !== 81)
      return res.json({ error: "Expected puzzle to be 81 characters long" });

    if (!/^[A-I][1-9]$/.test(coordinate))
      return res.json({ error: "Invalid coordinate" });

    if (!/^[1-9]$/.test(value)) return res.json({ error: "Invalid value" });

    let row = coordinate.charCodeAt(0) - 65;
    let col = parseInt(coordinate[1]) - 1;

    let index = row * 9 + col;
    let puzzleArr = puzzle.split(".");

    if (puzzle[index] === value) return res.json({ valid: true });

    let conflicts = [];

    if (!solver.checkRowPlacement(puzzle, row, col, value))
      conflicts.push("row");
    if (!solver.checkColPlacement(puzzle, row, col, value))
      conflicts.push("column");
    if (!solver.checkRegionPlacement(puzzle, row, col, value))
      conflicts.push("region");

    if (conflicts.length > 0)
      return res.json({ valid: false, conflict: conflicts });

    return res.json({ valid: true });
  });
};
