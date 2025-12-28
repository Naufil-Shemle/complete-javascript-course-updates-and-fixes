// Remember, we're gonna use strict mode in all scripts now!
"use strict";

//! Problem Solving
// PROBLEM 1:
// We work for a company building a smart home thermometer. Our most recent task is this: "Given an array of temperatures of one day, calculate the temperature amplitude. Keep in mind that sometimes there might be a sensor error."

//const temperatures = [3, -2, -6, -1, "error", 9, 13, 17, 15, 14, 9, 5];

// 1) Understanding the problem
// - What is temp amplitude? Ans: Difference between highest and lowest temp.
// - How to compute max and min temperatures?
// - What's a sensor error? And what to do?

// 2) Breaking up into sub-problems

// - How to ignore the errors?
// - Find max value in temp array.
// - Find min value in temp array.
// - Substract min from max (amplitude) and return it.
/*
const calcTempAmplitude = function (temps) {
  let max = temps[0];
  let min = temps[0];
  for (let i = 1; i < temps.length; i++) {
    const curtemp = temps[i];
    if (typeof curtemp !== "number") continue;

    if (curtemp > max) max = curtemp;
    if (curtemp < min) min = curtemp;
  }
  console.log(max, min);
  return max - min;
};

calcTempAmplitude([3, 7, 4, 1, 8]);
const amplitude = calcTempAmplitude(temperatures);
console.log(amplitude);
*/
// PROBLEM 2:
// Function should now receive 2 array of temps.

// 1) Understanding the problem
// - With 2 arrays, should we implement functionality twice> NO! Just merge two arrays

// 2) Breaking up into sub-problems
// - Merge 2 arrays?
/*
const calcTempAmplitudeNew = function (t1, t2) {
  const temps = t1.concat(t2);
  console.log(temps);

  let max = temps[0];
  let min = temps[0];
  for (let i = 1; i < temps.length; i++) {
    const curtemp = temps[i];
    if (typeof curtemp !== "number") continue;

    if (curtemp > max) max = curtemp;
    if (curtemp < min) min = curtemp;
  }
  console.log(max, min);
  return max - min;
};

calcTempAmplitudeNew([3, 7, 4, 1, 8]);
const amplitudeNew = calcTempAmplitudeNew([3, 5, 1], [9, 0, 5]);
console.log(amplitudeNew);
*/

//! Debugging
/*
const measureKelvin = function () {
  const measurement = {
    type: "temp",
    unit: "celsius",

    // C) FIX
    // value: Number(prompt("Degree celsius:")),
    value: 10,
  };

  // B) FIND
  console.table(measurement);

  console.log(measurement.value);
  console.warn(measurement.value);
  console.error(measurement.value);

  const kelvin = measurement.value + 273;
  return kelvin;
};
// A) IDENTIFY
console.log(measureKelvin());
*/
//! Using a Debugger
/*
const calcTempAmplitudeBug = function (t1, t2) {
  const temps = t1.concat(t2);
  console.log(temps);

  let max = temps[0];
  let min = temps[0];
  for (let i = 1; i < temps.length; i++) {
    const curtemp = temps[i];
    if (typeof curtemp !== "number") continue;

    if (curtemp > max) max = curtemp;
    if (curtemp < min) min = curtemp;
  }
  console.log(max, min);
  return max - min;
};

calcTempAmplitudeBug([3, 7, 4, 1, 8]);
const amplitudeBug = calcTempAmplitudeBug([3, 5, 1], [9, 4, 5]);
// A) IDENTIFY
console.log(amplitudeBug);
*/
//! Coding Challenge #1
/* 
Given an array of forecasting maximum temperatures, the thermometer displays a string with 
these temperature displays a string with these temperatures.

Example: [17, 21, 23] wil print "...17°C in 1 days ... 21°C 2 days ... 23°C in 3 days..."

Create a function 'printForecast' which takes in an array 'arr' and logs a string like 
the above to the console.

Use the problem-solving framework: Understand the problem and break it up into sub-problem!

TEST DATA 1: [17, 21, 23]
TEST DATA 2: [12, 5, -5, 0, 4]
*/

// 1) Understanding the problem
// - Array transformed to string, separated by ...
// - What is the X days? Answer: index + 1

// 2) Breaking up into sub-problems
// - Transform array into string.
// - Transform each element to string with °C
// - String needs to contain day (index + 1)
// - Add ... between elements and start and end of string.
/*
const data1 = [17, 21, 23];
const data2 = [12, 5, -5, 0, 4];

const printForecast = function (arr) {
  let str = "";
  for (let i = 0; i < arr.length; i++) {
    str += `${arr[i]}°C in ${i + 1} days ... `;
  }
  console.log("... " + str);
};

printForecast(data1);
*/
//! Coding Challenge #2 With AI
/*
Let's say you're building a time tracking application for freelancers. At some point in building this app, you need a function that recevies daily work hours for a certain week, and returns:
1. Total hours worked
2. Average daily hours
3. The day with the most hours worked
4. Number of days worked
5. Whether the week was full-time (worked 35 hours or more)

TEST DATA: [7.5, 8, 6.5, 0, 8.5, 4, 0]
*/

function analyzeWorkWeek(dailyHours) {
  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  // Validate that the input array has exactly 7 elements
  if (!Array.isArray(dailyHours) || dailyHours.length !== 7) {
    throw new Error("Input must be an array of exactly 7 daily work hours.");
  }

  // Calculate total hours worked
  const totalHours = dailyHours.reduce((sum, hours) => sum + hours, 0);

  // Calculate average daily hours, rounded to one decimal place
  const averageHours = +(totalHours / dailyHours.length).toFixed(1);

  // Find the day with the most hours worked
  let maxHours = Math.max(...dailyHours);
  let maxDayIndex = dailyHours.indexOf(maxHours);
  let maxDay = daysOfWeek[maxDayIndex]; //convert index to day name

  // Calculate the number of days worked (days with more than 0 hours)
  const daysWorked = dailyHours.filter((hours) => hours > 0).length;

  // Determine if the week was full-time (35 hours or more)
  const isFullTime = totalHours >= 35;

  // Return the structured object
  return {
    totalHours,
    averageHours,
    dayWithMostHours: maxDay,
    daysWorked,
    isFullTime,
  };
}

// Example usage:
const sampleWeek = [7.5, 8, 6.5, 0, 8.5, 5, 0];
console.log(analyzeWorkWeek(sampleWeek));

const sampleWeek2 = [7.5, 8, 6.5, 0, 8.5];
console.log(analyzeWorkWeek(sampleWeek2));
