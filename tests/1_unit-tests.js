const chai = require("chai");
const assert = chai.assert;

const Solver = require("../controllers/sudoku-solver.js");
let solver = new Solver();

suite("Unit Tests", () => {
  // 1️⃣ Valid puzzle string of 81 characters
  test("Logic handles a valid puzzle string of 81 characters", () => {
    assert.isTrue(solver.validate(".".repeat(81)));
  });

  // 2️⃣ Invalid characters
  test("Logic handles a puzzle string with invalid characters", () => {
    assert.deepEqual(solver.validate("A".repeat(81)), {
      error: "Invalid characters in puzzle",
    });
  });

  // 3️⃣ Invalid length
  test("Logic handles a puzzle string that is not 81 characters in length", () => {
    assert.deepEqual(solver.validate(".".repeat(80)), {
      error: "Expected puzzle to be 81 characters long",
    });
  });

  // 4️⃣ Valid row placement
  test("Logic handles a valid row placement", () => {
    assert.isTrue(solver.checkRowPlacement(".".repeat(81), 0, 0, "1"));
  });

  // 5️⃣ Invalid row placement
  test("Logic handles an invalid row placement", () => {
    const puzzle = "1........".padEnd(81, ".");
    assert.isFalse(solver.checkRowPlacement(puzzle, 0, 1, "1"));
  });

  // 6️⃣ Valid column placement
  test("Logic handles a valid column placement", () => {
    assert.isTrue(solver.checkColPlacement(".".repeat(81), 0, 0, "1"));
  });

  // 7️⃣ Invalid column placement
  test("Logic handles an invalid column placement", () => {
    const puzzle = "1" + ".".repeat(80);
    assert.isFalse(solver.checkColPlacement(puzzle, 1, 0, "1"));
  });

  // 8️⃣ Valid region placement
  test("Logic handles a valid region (3x3 grid) placement", () => {
    assert.isTrue(solver.checkRegionPlacement(".".repeat(81), 1, 1, "1"));
  });

  // 9️⃣ Invalid region placement
  test("Logic handles an invalid region (3x3 grid) placement", () => {
    const puzzle = "1" + ".".repeat(80);
    assert.isFalse(solver.checkRegionPlacement(puzzle, 1, 1, "1"));
  });

  // 🔟 Valid puzzle passes solver
  test("Valid puzzle strings pass the solver", () => {
    const puzzle =
      "1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.";
    const result = solver.solve(puzzle);
    assert.property(result, "solution");
  });

  // 1️⃣1️⃣ Invalid puzzle fails solver
  test("Invalid puzzle strings fail the solver", () => {
    const result = solver.solve("1".repeat(81));
    assert.property(result, "error");
  });

  // 1️⃣2️⃣ Expected solution check
  test("Solver returns the expected solution for an incomplete puzzle", () => {
    const puzzle =
      "1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.";

    const expectedSolution =
      "135762984946381257728459613694517832812936745357824196473298561581673429269145378";

    const result = solver.solve(puzzle);
    assert.equal(result.solution, expectedSolution);
  });
});
