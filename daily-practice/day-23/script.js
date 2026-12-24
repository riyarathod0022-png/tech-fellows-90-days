// ==================================================
// DAY 23: FUNCTIONS, SCOPE AND ARRAY METHODS
// ==================================================


// ==================================================
// TASK 1: FUNCTION DECLARATIONS
// ==================================================

// Prediction: Functions will return square, even/odd
// and greeting results.

console.log("\n========== TASK 1: DECLARATIONS ==========");

function square(n) {
    return n * n;
}

function isEven(n) {
    return n % 2 === 0;
}

function greet(name) {
    return "Hello, " + name + "!";
}

console.log("Square:", square(2), square(5), square(10));
console.log("Is Even:", isEven(4), isEven(7), isEven(10));
console.log("Greetings:", greet("Riya"), greet("Krutisha"), greet("Diya"));


// ==================================================
// TASK 2: RETURN VS CONSOLE.LOG
// ==================================================

// Prediction: addPrint() will return undefined.
// addReturn() will return a value for calculations.

console.log("\n========== TASK 2: RETURN VS CONSOLE.LOG ==========");

function addPrint(a, b) {
    console.log("Sum using addPrint:", a + b);
}

function addReturn(a, b) {
    return a + b;
}

const x = addPrint(2, 3);
console.log("Value of x:", x);
console.log("addReturn multiplied by 10:", addReturn(2, 3) * 10);

// Difference:
// console.log() only displays the result.
// return sends the value back to the caller.
// A function without return gives undefined.


// ==================================================
// TASK 3: PARAMETERS
// ==================================================

// Prediction: Default parameters will be used when
// no argument is passed. Rest parameters collect
// multiple arguments into an array.

console.log("\n========== TASK 3: PARAMETERS ==========");

function greetGuest(name = "Guest") {
    return "Hello, " + name + "!";
}

console.log(greetGuest());
console.log(greetGuest("Riya"));
console.log(greetGuest("Diya", "Student"));

function sum(...numbers) {
    let total = 0;

    for (const number of numbers) {
        total += number;
    }

    return total;
}

function average(...numbers) {
    if (numbers.length === 0) {
        return 0;
    }

    return sum(...numbers) / numbers.length;
}

console.log("Sum:", sum(1, 2, 3, 4));
console.log("Average:", average(1, 2, 3, 4));
console.log("Empty Average:", average());


// ==================================================
// TASK 4: FUNCTION EXPRESSIONS AND ARROW FUNCTIONS
// ==================================================

// Prediction: Function expressions and arrow functions
// will return the same results as function declarations.
// Object return needs parentheses in arrow functions.

console.log("\n========== TASK 4: FUNCTION EXPRESSIONS AND ARROW FUNCTIONS ==========");

// Function Expression
const squareExpression = function(n) {
    return n * n;
};

console.log("Function Expression:", squareExpression(5));

// Arrow Function
const squareArrow = (n) => n * n;

console.log("Arrow Function:", squareArrow(6));

// Other Arrow Functions
const double = (n) => n * 2;

const isAdult = (age) => age >= 18;

const fullName = (first, last) => first + " " + last;

const makeUser = (name, age) => ({ name: name, age: age });

console.log("Double:", double(5));
console.log("Is Adult:", isAdult(20));
console.log("Is Adult:", isAdult(15));
console.log("Full Name:", fullName("Riya", "Rathod"));
console.log("User Object:", makeUser("Riya", 20));

// Without parentheses:
// const makeUserWrong = (name, age) => { name: name, age: age };
// This returns undefined because curly braces are
// treated as a function body, not an object.
// Parentheses make JavaScript recognize the object return.


// ==================================================
// TASK 5: SCOPE
// ==================================================

// Prediction: Global variables can be accessed everywhere.
// let is block-scoped, while var is function-scoped.
// A local variable can shadow a global variable.

console.log("\n========== TASK 5: SCOPE ==========");

let globalVariable = "I am global";

function scopeExample() {
    let functionVariable = "I am inside a function";

    console.log(globalVariable);
    console.log(functionVariable);
}

scopeExample();

if (true) {
    let blockVariable = "I am inside a let block";
    console.log(blockVariable);
}

// console.log(blockVariable);
// ReferenceError: blockVariable is not defined.
// Reason: let is block-scoped.

if (true) {
    var varVariable = "I am declared using var";
}

console.log("Var outside block:", varVariable);

// var is function-scoped, so it can be accessed
// outside the if block.

let studentName = "Global Riya";

function shadowExample() {
    let studentName = "Local Riya";
    console.log("Inside function:", studentName);
}

shadowExample();
console.log("Outside function:", studentName);

// Local studentName shadows the global studentName.


// ==================================================
// TASK 6: HOISTING
// ==================================================

// Prediction: Function declarations work before their line.
// Arrow functions stored in const and var function expressions
// cannot be called before assignment.

console.log("\n========== TASK 6: HOISTING ==========");

// 1. Function Declaration
console.log("Declaration before definition:", declarationFunction());

function declarationFunction() {
    return "Function declaration works!";
}

// 2. Const Arrow Function
try {
    constResult();
} catch (error) {
    console.log("Const arrow error:", error.name);
}

// Error: Cannot access 'constResult' before initialization.
// Reason: const variables are in the temporal dead zone.

const constResult = () => "Const arrow function works";

console.log(constResult());

// 3. Var Function Expression
try {
    varResult();
} catch (error) {
    console.log("Var function error:", error.name);
}

// Error: varResult is not a function.
// Reason: var is hoisted with undefined, not its function value.

var varResult = function() {
    return "Var function expression works";
};

console.log(varResult());

// Three results:
// Function declaration: works before definition.
// Const arrow function: ReferenceError.
// Var function expression: TypeError.


// ==================================================
// TASK 7: SMALL UTILITY FUNCTIONS
// ==================================================

// Prediction: Utility functions will calculate grades,
// totals, palindrome, prime, factorial, capitalization
// and FizzBuzz results correctly.

console.log("\n========== TASK 7: SMALL UTILITY FUNCTIONS ==========");

// 1. getGrade()
function getGrade(percentage) {
    if (percentage < 0 || percentage > 100) {
        return "Invalid";
    }

    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";
    if (percentage >= 60) return "D";
    if (percentage >= 40) return "E";

    return "F";
}

console.log("Grades:", getGrade(95), getGrade(89.99), getGrade(35));
console.assert(getGrade(95) === "A", "Grade A failed");
console.assert(getGrade(89.99) === "B", "Grade B failed");

// 2. calculateTotal()
function calculateTotal(marksArray) {
    let total = 0;

    for (const mark of marksArray) {
        total += mark;
    }

    return total;
}

console.log("Totals:",
    calculateTotal([20, 30, 40]),
    calculateTotal([10, 15, 25]),
    calculateTotal([])
);

console.assert(calculateTotal([20, 30]) === 50, "Total failed");
console.assert(calculateTotal([]) === 0, "Empty total failed");

// 3. isPalindrome()
function isPalindrome(text) {
    const cleaned = text.toLowerCase();
    return cleaned === cleaned.split("").reverse().join("");
}

console.log("Palindrome:",
    isPalindrome("Madam"),
    isPalindrome("Hello"),
    isPalindrome("Level")
);

console.assert(isPalindrome("Madam") === true, "Palindrome failed");
console.assert(isPalindrome("Hello") === false, "Non-palindrome failed");

// 4. isPrime()
function isPrime(n) {
    if (!Number.isInteger(n) || n <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log("Prime:",
    isPrime(7),
    isPrime(10),
    isPrime(1)
);

console.assert(isPrime(7) === true, "Prime failed");
console.assert(isPrime(1) === false, "One is not prime");

// 5. factorial()
function factorial(n) {
    if (!Number.isInteger(n) || n < 0) {
        return null;
    }

    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log("Factorial:",
    factorial(5),
    factorial(3),
    factorial(0)
);

console.assert(factorial(5) === 120, "Factorial failed");
console.assert(factorial(0) === 1, "Zero factorial failed");

// 6. capitalize()
function capitalize(text) {
    if (text.length === 0) {
        return "";
    }

    return text.charAt(0).toUpperCase() + text.slice(1);
}

console.log("Capitalize:",
    capitalize("riya"),
    capitalize("javascript"),
    capitalize("")
);

console.assert(capitalize("riya") === "Riya", "Capitalize failed");
console.assert(capitalize("") === "", "Empty string failed");

// 7. fizzBuzz()
function fizzBuzz(n) {
    if (n % 3 === 0 && n % 5 === 0) return "FizzBuzz";
    if (n % 3 === 0) return "Fizz";
    if (n % 5 === 0) return "Buzz";

    return String(n);
}

console.log("FizzBuzz:",
    fizzBuzz(3),
    fizzBuzz(5),
    fizzBuzz(15)
);

console.assert(fizzBuzz(3) === "Fizz", "Fizz failed");
console.assert(fizzBuzz(15) === "FizzBuzz", "FizzBuzz failed");


// ==================================================
// TASK 8: CALLBACKS AND ARRAY METHODS
// ==================================================

// Prediction: Array methods will print, transform,
// filter and calculate values from the marks array.
// Loop versions will give matching results.

console.log("\n========== TASK 8: CALLBACKS AND ARRAY METHODS ==========");

const marks = [72, 45, 88, 91, 33, 67];

// forEach
console.log("forEach:");
marks.forEach((mark, index) => {
    console.log("Index:", index, "Mark:", mark);
});

// map
const increasedMarks = marks.map(mark => Math.min(mark + 5, 100));
console.log("Map (+5, maximum 100):", increasedMarks);

// filter
const passedMarks = marks.filter(mark => mark >= 40);
console.log("Filter (40 or more):", passedMarks);

// find
const firstAbove80 = marks.find(mark => mark > 80);
console.log("Find first above 80:", firstAbove80);

// findIndex
const indexAbove80 = marks.findIndex(mark => mark > 80);
console.log("FindIndex above 80:", indexAbove80);

// some
const hasBelow35 = marks.some(mark => mark < 35);
console.log("Some below 35:", hasBelow35);

// every
const allAtLeast35 = marks.every(mark => mark >= 35);
console.log("Every 35 or more:", allAtLeast35);

// reduce
const marksSum = marks.reduce((total, mark) => total + mark, 0);
const highestMark = marks.reduce((highest, mark) => Math.max(highest, mark), marks[0]);

console.log("Reduce Sum:", marksSum);
console.log("Reduce Highest:", highestMark);

// Loop versions for comparison with Day 20 and Day 21
let loopSum = 0;
let loopHighest = marks[0];
let loopPassed = [];
let loopIncreased = [];

for (const mark of marks) {
    loopSum += mark;

    if (mark > loopHighest) {
        loopHighest = mark;
    }

    if (mark >= 40) {
        loopPassed.push(mark);
    }

    loopIncreased.push(Math.min(mark + 5, 100));
}

console.log("Loop Sum:", loopSum);
console.log("Loop Highest:", loopHighest);
console.log("Loop Passed Marks:", loopPassed);
console.log("Loop Increased Marks:", loopIncreased);

// Array methods perform these operations in a shorter way,
// while loops use repeated statements to achieve the same result.


// ==================================================
// TASK 9: ARRAY METHODS WITH OBJECTS
// ==================================================

// Prediction: map, filter, find and reduce will work
// with student objects. Sorting a copy will not change
// the original students array.

console.log("\n========== TASK 9: ARRAY METHODS WITH OBJECTS ==========");

const students = [
    { name: "Riya", marks: 85 },
    { name: "Krutisha", marks: 72 },
    { name: "Diya", marks: 45 },
    { name: "Nirali", marks: 92 },
    { name: "Rutika", marks: 38 }
];

// Get all names
const studentNames = students.map(student => student.name);
console.log("All Names:", studentNames);

// Students with 50 or more marks
const qualifiedNames = students
    .filter(student => student.marks >= 50)
    .map(student => student.name)
    .join(", ");

console.log("Students with 50 or more marks:", qualifiedNames);

// Find one student by name
const foundStudent = students.find(student => student.name === "Diya");
console.log("Found Student:", foundStudent);

// Average marks
const averageMarks = students.reduce(
    (total, student) => total + student.marks, 0
) / students.length;

console.log("Average Marks:", averageMarks);

// Sorted copy: highest to lowest
const sortedStudents = [...students].sort(
    (a, b) => b.marks - a.marks
);

console.log("Sorted Students:", sortedStudents);

// Original array remains unchanged
console.log("Original Students Array:", students);


// ==================================================
// TASK 10: FUNCTIONS AS VALUES
// ==================================================

// Prediction: applyTwice() will apply a function two times.
// repeat() will call an action for every number from 1 to times.

console.log("\n========== TASK 10: FUNCTIONS AS VALUES ==========");

function applyTwice(fn, value) {
    return fn(fn(value));
}

console.log("Double applied twice:", applyTwice(double, 5));
console.log("Square applied twice:", applyTwice(square, 2));

function repeat(times, action) {
    for (let i = 1; i <= times; i++) {
        action(i);
    }
}

repeat(3, function(i) {
    console.log("Round " + i);
});


// ==================================================
// TASK 11: DEBUG CHALLENGE
// ==================================================

// Prediction: The corrected functions will return
// proper values, object literals and accessible variables.

console.log("\n========== TASK 11: DEBUG CHALLENGE ==========");

// Mistake 1: Missing return statement.
// Reason: Without return, the function gives undefined.
function add(a, b) {
    return a + b;
}

console.log("Add:", add(2, 3));

// Mistake 2: Missing return in arrow function.
// Reason: Curly braces require an explicit return.
const debugDouble = (n) => {
    return n * 2;
};

console.log("Double:", debugDouble(4));

// Mistake 3: Object return needs parentheses.
// Reason: Parentheses identify the object literal.
const debugMakeUser = (name) => ({ name: name });

console.log("Make User:", debugMakeUser("Asha"));

// Mistake 4: Incorrect variable name 'nam'.
// Reason: The parameter is named 'name'.
function debugGreet(name = "Guest") {
    return "Hello " + name;
}

// Mistake 5: Function was passed instead of called.
// Reason: greet() calls the function and returns its result.
console.log(debugGreet());

// Mistake 6: Counter was resetting on every call.
// Reason: The count variable must be preserved between calls.
function counter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const count = counter();

console.log("Counter:", count(), count());

// Mistake 7: let variable was accessed outside its block.
// Reason: let is block-scoped, so secret must be used inside.
if (true) {
    let secret = 42;
    console.log("Secret:", secret);
}

// All 7 mistakes have been corrected and explained.

console.log("\n========== DAY 23 ALL TASKS COMPLETED ==========");
