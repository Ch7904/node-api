const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));
const FULL_NAME = process.env.FULL_NAME || "john_doe";
const DOB_DDMMYYYY = process.env.DOB_DDMMYYYY || "17091999";
const EMAIL = process.env.EMAIL || "john@xyz.com";
const ROLL = process.env.ROLL || "ABCD123";
const isPureAlpha = (s) => /^[A-Za-z]+$/.test(s);
const isIntegerString = (s) => /^-?\d+$/.test(s);

function extractAllLetters(data) {
  const letters = [];
  for (const item of data) {
    const str = String(item);
    for (const ch of str) {
      if (/[A-Za-z]/.test(ch)) letters.push(ch);
    }
  }
  return letters;
}

function reverseAlternatingCaps(letters) {
  const rev = letters.slice().reverse().join("");
  let out = "";
  for (let i = 0; i < rev.length; i++) {
    out += i % 2 === 0 ? rev[i].toUpperCase() : rev[i].toLowerCase();
  }
  return out;
}

function processData(data) {
  const even_numbers = [];
  const odd_numbers = [];
  const alphabets = [];
  const special_characters = [];
  let sum = 0;

  for (const item of data) {
    const s = String(item);

    if (isIntegerString(s)) {
      const n = parseInt(s, 10);
      if (Math.abs(n) % 2 === 0) even_numbers.push(s);
      else odd_numbers.push(s);
      sum += n;
    } else if (isPureAlpha(s)) {
      alphabets.push(s.toUpperCase());
    } else if (/^[^A-Za-z0-9]+$/.test(s)) {
      special_characters.push(s);
    } else {
      special_characters.push(s);
    }
  }

  const letters = extractAllLetters(data);
  const concat_string = reverseAlternatingCaps(letters);

  return {
    odd_numbers,
    even_numbers,
    alphabets,
    special_characters,
    sum: String(sum),
    concat_string
  };
}

app.post("/bfhl", (req, res) => {
  try {
    const payload = req.body || {};
    const data = Array.isArray(payload.data) ? payload.data : [];

    const result = processData(data);

    return res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME.toLowerCase()}_${DOB_DDMMYYYY}`,
      email: EMAIL,
      roll_number: ROLL,
      ...result
    });
  } catch (err) {
    return res.status(200).json({
      is_success: false,
      user_id: `${FULL_NAME.toLowerCase()}_${DOB_DDMMYYYY}`,
      email: EMAIL,
      roll_number: ROLL,
      odd_numbers: [],
      even_numbers: [],
      alphabets: [],
      special_characters: [],
      sum: "0",
      concat_string: ""
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 BFHL API running on http://localhost:${PORT}/bfhl`);
});
