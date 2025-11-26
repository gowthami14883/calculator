const express = require("express");
const app = express();

app.use(express.json()); // to read JSON body
// All
function add (a,b){
    return Number(a) + b
}
app.post("/cal", (req, res) => {
  const { a, b } = req.body;
  res.json({ 
    sum: add(a,b),
    sub: Number(a) - b,
    multy: Number(a) * b,
    did: Number(a) / b,

 });
});
// Add
app.post("/add", (req, res) => {
  const { a, b } = req.body;
  res.json({ result:add(a,b)});
});

// Subtract
app.post("/subtract", (req, res) => {
  const { a, b } = req.body;
  res.json({ result: a - b });
});

// Multiply
app.post("/multiply", (req, res) => {
  const { a, b } = req.body;
  res.json({ result: a * b });
});

// Divide
app.post("/divide", (req, res) => {
  const { a, b } = req.body;

  if (b === 0) {
    return res.status(400).json({ error: "Cannot divide by zero" });
  }
  res.json({ result: a / b });
});

app.listen(3000, () => {
  console.log("Calculator API running on http://localhost:3000");
});
