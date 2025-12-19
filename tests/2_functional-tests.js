const chai = require("chai");
const chaiHttp = require("chai-http");
const assert = chai.assert;
const server = require("../server");

chai.use(chaiHttp);

const validPuzzle =
  "1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.";

suite("Functional Tests", () => {
  // 1️⃣ Solve valid puzzle
  test("Solve a puzzle with valid puzzle string", (done) => {
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: validPuzzle })
      .end((err, res) => {
        assert.equal(res.status, 200);
        assert.property(res.body, "solution");
        done();
      });
  });

  // 2️⃣ Missing puzzle
  test("Solve a puzzle with missing puzzle string", (done) => {
    chai
      .request(server)
      .post("/api/solve")
      .send({})
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Required field missing" });
        done();
      });
  });

  // 3️⃣ Invalid characters
  test("Solve a puzzle with invalid characters", (done) => {
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: "A".repeat(81) })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Invalid characters in puzzle" });
        done();
      });
  });

  // 4️⃣ Incorrect length
  test("Solve a puzzle with incorrect length", (done) => {
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: ".".repeat(80) })
      .end((err, res) => {
        assert.deepEqual(res.body, {
          error: "Expected puzzle to be 81 characters long",
        });
        done();
      });
  });

  // 5️⃣ Unsolvable puzzle
  test("Solve a puzzle that cannot be solved", (done) => {
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: "1".repeat(81) })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Puzzle cannot be solved" });
        done();
      });
  });

  // 6️⃣ Check placement with all fields
  test("Check a puzzle placement with all fields", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: validPuzzle,
        coordinate: "A1",
        value: "1",
      })
      .end((err, res) => {
        assert.property(res.body, "valid");
        done();
      });
  });

  // 7️⃣ Single conflict
  test("Check a puzzle placement with single placement conflict", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: validPuzzle,
        coordinate: "A2",
        value: "1",
      })
      .end((err, res) => {
        assert.isFalse(res.body.valid);
        assert.deepEqual(res.body.conflict, ["row"]);
        done();
      });
  });

  // 8️⃣ Multiple conflicts
  test("Check a puzzle placement with multiple placement conflicts", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: validPuzzle,
        coordinate: "B1",
        value: "1",
      })
      .end((err, res) => {
        assert.isFalse(res.body.valid);
        assert.includeMembers(res.body.conflict, ["row", "column"]);
        done();
      });
  });

  // 9️⃣ All conflicts
  test("Check a puzzle placement with all placement conflicts", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: validPuzzle,
        coordinate: "B2",
        value: "1",
      })
      .end((err, res) => {
        assert.isFalse(res.body.valid);
        assert.includeMembers(res.body.conflict, ["row", "column", "region"]);
        done();
      });
  });

  // 🔟 Missing required fields
  test("Check a puzzle placement with missing required fields", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({ puzzle: validPuzzle })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Required field(s) missing" });
        done();
      });
  });

  // 1️⃣1️⃣ Invalid characters
  test("Check a puzzle placement with invalid characters", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: "A".repeat(81),
        coordinate: "A1",
        value: "1",
      })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Invalid characters in puzzle" });
        done();
      });
  });

  // 1️⃣2️⃣ Incorrect length
  test("Check a puzzle placement with incorrect length", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: ".".repeat(80),
        coordinate: "A1",
        value: "1",
      })
      .end((err, res) => {
        assert.deepEqual(res.body, {
          error: "Expected puzzle to be 81 characters long",
        });
        done();
      });
  });

  // 1️⃣3️⃣ Invalid coordinate
  test("Check a puzzle placement with invalid placement coordinate", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: validPuzzle,
        coordinate: "Z9",
        value: "1",
      })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Invalid coordinate" });
        done();
      });
  });

  // 1️⃣4️⃣ Invalid value
  test("Check a puzzle placement with invalid placement value", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: validPuzzle,
        coordinate: "A1",
        value: "10",
      })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Invalid value" });
        done();
      });
  });
});
