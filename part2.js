import { readFileSync } from "node:fs";

const input = readFileSync("./input.txt", "utf8").trim();

// Get list of reports by splitting on new lines
const reports = input.split("\n").map((line) => line.split(" ").map(Number));

function isSafe(report) {
  // Direction is 0 until found, 1 if increasing, -1 if decreasing
  let direction = 0;

  for (let i = 1; i < report.length; i++) {
    const diff = report[i] - report[i - 1];

    // A valid diff needs to change by at least and at most 3
    if (diff === 0 || Math.abs(diff) > 3) {
      return false;
    }

    const stepDirection = Math.sign(diff);

    // Figure out direction based on first step
    if (direction === 0) {
      direction = stepDirection;
      continue;
    }

    // Subsequent steps MUST follow the same direction
    if (stepDirection !== direction) {
      return false;
    }
  }

  return true;
}

function isSafeDampened(report) {
  // Only need to dampen if the report fails
  if (isSafe(report)) {
    return true;
  }

  // Try removing one level at a time.
  for (let i = 0; i < report.length; i++) {
    const withoutLevel = [...report.slice(0, i), ...report.slice(i + 1)];

    if (isSafe(withoutLevel)) {
      return true;
    }
  }

  return false;
}

let numSafe = 0;

for (const report of reports) {
  if (isSafeDampened(report)) {
    numSafe++;
  }
}

console.log("Part 2:", numSafe);
