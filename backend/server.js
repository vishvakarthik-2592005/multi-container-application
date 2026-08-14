const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://database:27017/mydb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err));

// Define schema and model
const logSchema = new mongoose.Schema({
  input_text: String,
  output_text: String,
  createdAt: { type: Date, default: Date.now }
});

const Log = mongoose.model("Log", logSchema);

// API route
app.post("/process", async (req, res) => {
  const input = req.body.input;

  if (!input) {
    return res.json({ output: "Please enter some text" });
  }

  const output = input.toUpperCase(); // Backend logic

  try {
    const log = new Log({ input_text: input, output_text: output });
    await log.save();
    res.json({ output });
  } catch (err) {
    console.error("MongoDB save error:", err);
    res.json({ output: "Database error" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});