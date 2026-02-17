// 🔹 Problem 1: Create an Array of Fruits 

// Task:
// Create an array using literal syntax with 3 fruits: "apple", "banana", "mango"
// Print the array to the console.
// // Expected Output: ["apple", "banana", "mango"]

const fruits=["apple","banana","mango"]
console.log(fruits);

// 🔹 Problem 2: Create an Array Using Constructor
// Task:
// Create an array of 3 numbers using the new Array() constructor.
// Print each value using console.log().
// Example: new Array(10, 20, 30)


const numbers=new Array(10,20,30)
console.log(numbers[0]);
console.log(numbers[1]);
console.log(numbers[2]);

// 🔹 Problem 3: Access Elements by Index
// Task:
// Given the array ["pen", "pencil", "eraser"], print:
// First item
// Second item
// Third item

const stationary =["pen","pencil","eraser"]
console.log("First item" , stationary[0]);
console.log("Second item" , stationary[1]);
console.log("Third item" , stationary[2]);

// 🔹 Problem 4: Manually Add Element to End
// Task:
// Create an array of colors: ["red", "blue"]
// Manually add "green" at the end

const colors=["red","blue"];
colors[2]="green"
console.log(colors);

// 🔹 Problem 5: Update Array Value
// Task:
// Create an array of 5 students.
// Update the third student’s name.
// const students = ["Ali", "Sara", "Bilal", "Zain", "Areeba"];
// Change "Bilal" to "Omar"

const students=["Ali","Sara","Bilal","Zain","Areeba"]
students[2]="Omar"
console.log(students);



// 🔹 Problem 6: Replace First and Last Elements
// Task:
// Given an array ["start", "middle", "end"]:
// Replace "start" with "first"
// Replace "end" with "last"

const arr=["start","middle","end"];
// arr.shift()
arr.pop()
arr.push("last")
arr.shift()
arr.unshift("first")
console.log(arr);


