class SudokuSolver {
  validate(puzzleString) {
    if (!puzzleString) return { error: "Required field missing" };
    if (/[^1-9.]/g.test(puzzleString))
      return { error: "Invalid characters in puzzle" };
    if (puzzleString.length !== 81)
      return { error: "Expected puzzle to be 81 characters long" };
    return true;
  }

  checkRowPlacement(puzzleString, row, column, value) {
    let start = row * 9;
    let rowValues = puzzleString.slice(start, start + 9);
    return !rowValues.includes(value);
  }

  checkColPlacement(puzzleString, row, column, value) {
    for (let r = 0; r < 9; r++) {
      if (puzzleString[r * 9 + column] === value) return false;
    }
    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    let regionRow = Math.floor(row / 3) * 3;
    let regionCol = Math.floor(column / 3) * 3;

    for (let r = regionRow; r < regionRow + 3; r++) {
      for (let c = regionCol; c < regionCol + 3; c++) {
        if (puzzleString[r * 9 + c] === value) return false;
      }
    }
    return true;
  }

  solve(puzzleString) {
    let validation = this.validate(puzzleString);
    if (validation !== true) return validation;

    // 🔴 NEW CHECK: initial puzzle validity
    for (let i = 0; i < 81; i++) {
      if (puzzleString[i] !== ".") {
        let row = Math.floor(i / 9);
        let col = i % 9;
        let value = puzzleString[i];

        let tempPuzzle =
          puzzleString.slice(0, i) + "." + puzzleString.slice(i + 1);

        if (
          !this.checkRowPlacement(tempPuzzle, row, col, value) ||
          !this.checkColPlacement(tempPuzzle, row, col, value) ||
          !this.checkRegionPlacement(tempPuzzle, row, col, value)
        ) {
          return { error: "Puzzle cannot be solved" };
        }
      }
    }

    let puzzle = puzzleString.split("");

    const solveSudoku = () => {
      for (let i = 0; i < 81; i++) {
        if (puzzle[i] === ".") {
          let row = Math.floor(i / 9);
          let col = i % 9;

          for (let num = 1; num <= 9; num++) {
            let val = num.toString();
            if (
              this.checkRowPlacement(puzzle.join(""), row, col, val) &&
              this.checkColPlacement(puzzle.join(""), row, col, val) &&
              this.checkRegionPlacement(puzzle.join(""), row, col, val)
            ) {
              puzzle[i] = val;
              if (solveSudoku()) return true;
              puzzle[i] = ".";
            }
          }
          return false;
        }
      }
      return true;
    };

    if (!solveSudoku()) return { error: "Puzzle cannot be solved" };

    return { solution: puzzle.join("") };
  }
}

module.exports = SudokuSolver;
