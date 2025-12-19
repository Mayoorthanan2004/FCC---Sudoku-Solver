const chai = require("chai");
const chaiHttp = require("chai-http");
const assert = chai.assert;
const server = require("../server");

chai.use(chaiHttp);

const validPuzzle =
  "1.5..2.84..63.12.7.2..5.....9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.";

suite("Functional Tests", () => {
  test("Solve a puzzle with valid puzzle string", (done) => {
    chai
      .request(server)
      .post("/api/solve")
      .send({ puzzle: validPuzzle })
      .end((err, res) => {
        assert.property(res.body, "solution");
        done();
      });
  });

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

  // ✅ Single conflict (ROW must exist)
  test("Check a puzzle placement with single placement conflict", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: validPuzzle,
        coordinate: "A3",
        value: "1",
      })
      .end((err, res) => {
        assert.isFalse(res.body.valid);
        assert.includeMembers(res.body.conflict, ["row"]);
        done();
      });
  });

  // ✅ Multiple conflicts (at least 2)
  test("Check a puzzle placement with multiple placement conflicts", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: validPuzzle,
        coordinate: "C1",
        value: "1",
      })
      .end((err, res) => {
        assert.isFalse(res.body.valid);
        assert.isAtLeast(res.body.conflict.length, 2);
        assert.includeMembers(res.body.conflict, ["column"]);
        done();
      });
  });

  // ✅ All conflicts
  test("Check a puzzle placement with all placement conflicts", (done) => {
    chai
      .request(server)
      .post("/api/check")
      .send({
        puzzle: validPuzzle,
        coordinate: "A1",
        value: "2",
      })
      .end((err, res) => {
        assert.isFalse(res.body.valid);
        assert.includeMembers(res.body.conflict, ["row", "column", "region"]);
        done();
      });
  });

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
