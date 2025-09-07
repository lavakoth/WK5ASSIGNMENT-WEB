// Part 1: Variables & Conditionals

let userName = "Lavendar";
let age = 20;

if (age >= 18) {
  console.log(userName + " is an adult.");
} else {
  console.log(userName + " is a minor.");
}


// Part 2: Custom Functions

// Function 1: Greet user
function greetUser(name) {
  return "Hello, " + name + "! Welcome to the site.";
}

// Function 2: Generate a list of numbers
function generateNumbers(limit) {
  let numbers = [];
  for (let i = 1; i <= limit; i++) {
    numbers.push(i);
  }
  return numbers;
}

// Part 3: Loops

// Example 1: For loop
for (let i = 1; i <= 3; i++) {
  console.log("For loop count: " + i);
}

// Example 2: While loop
let count = 1;
while (count <= 3) {
  console.log("While loop count: " + count);
  count++;
}


// Part 4: DOM Interact

// 1. Change text when button clicked
document.getElementById("changeTextBtn").addEventListener("click", function() {
  document.getElementById("title").textContent = "The Title Has Changed!";
});

// 2. Show list of numbers in output div
document.getElementById("showListBtn").addEventListener("click", function() {
  let nums = generateNumbers(5); // Use custom function
  document.getElementById("output").textContent = "Numbers: " + nums.join(", ");
});

// 3. Greet user and display in output div
document.getElementById("greetBtn").addEventListener("click", function() {
  let message = greetUser(userName);
  document.getElementById("output").textContent = message;
});
