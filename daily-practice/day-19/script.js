/* ==========================================
   DAY 19 - CONDITIONALS
   Tech Fellows - 90-Day MERN Internship
========================================== */


// TASK 1: IF AND ELSE
console.log("========== TASK 1: IF AND ELSE ==========");

let ageInput = prompt("Task 1: Enter your age:");
let age = Number(ageInput);

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// Test Results:
// 17  -> Minor
// 18  -> Adult
// 19  -> Adult
// abc -> Minor (Number("abc") gives NaN,
// and NaN >= 18 is false.)


// TASK 2: ELSE IF LADDER
console.log("========== TASK 2: ELSE IF LADDER ==========");

let temperature = Number(prompt("Task 2: Enter temperature:"));

if (temperature <= 0) {
    console.log("Freezing");
} else if (temperature <= 15) {
    console.log("Cold");
} else if (temperature <= 30) {
    console.log("Pleasant");
} else {
    console.log("Hot");
}

// Test Results:
// 0  -> Freezing
// 15 -> Cold
// 30 -> Pleasant
// 31 -> Hot

// Wrong order demonstration:
let wrongTemperature = 15;

if (wrongTemperature <= 30) {
    console.log("Wrong Order:", "Pleasant");
} else if (wrongTemperature <= 15) {
    console.log("Cold");
}

// Output: Pleasant
// Reason: The first condition is true,
// so the second condition never executes.


// TASK 3: LOGICAL CONDITIONS
console.log("========== TASK 3: LOGICAL CONDITIONS ==========");

// (a) Driving Eligibility

let drivingCases = [
    { age: 20, hasLicense: true },
    { age: 20, hasLicense: false },
    { age: 16, hasLicense: true },
    { age: 16, hasLicense: false }
];

drivingCases.forEach(function(person) {
    if (person.age >= 18 && person.hasLicense === true) {
        console.log("Can drive");
    } else {
        console.log("Cannot drive");
    }
});

// Test Results:
// 20, true  -> Can drive
// 20, false -> Cannot drive
// 16, true  -> Cannot drive
// 16, false -> Cannot drive


// (b) Ticket Price

let people = [
    { name: "Aman", age: 3, student: false },
    { name: "Riya", age: 4, student: true },
    { name: "Neha", age: 18, student: true },
    { name: "Raj", age: 25, student: false },
    { name: "Kiran", age: 60, student: false },
    { name: "Maya", age: 65, student: true }
];

people.forEach(function(person) {
    if (person.age < 5) {
        console.log(person.name + ": Free");
    } else if (person.student === true || person.age >= 60) {
        console.log(person.name + ": Discounted");
    } else {
        console.log(person.name + ": Full price");
    }
});

// Test Results:
// Aman  -> Free
// Riya  -> Free
// Neha  -> Discounted
// Raj   -> Full price
// Kiran -> Discounted
// Maya  -> Discounted


// TASK 4: RANGES AND LEAP YEAR
console.log("========== TASK 4: RANGES AND LEAP YEAR ==========");

// Number Range

let numbers = [0, 1, 100, 101];

numbers.forEach(function(number) {
    if (number >= 1 && number <= 100) {
        console.log(number + " is in range");
    } else {
        console.log(number + " is out of range");
    }
});

// Test Results:
// 0   -> Out of range
// 1   -> In range
// 100 -> In range
// 101 -> Out of range


// Leap Year

let years = [1900, 2000, 2024, 2026];

years.forEach(function(year) {
    if (
        (year % 4 === 0 && year % 100 !== 0) ||
        year % 400 === 0
    ) {
        console.log(year + " is a Leap Year");
    } else {
        console.log(year + " is not a Leap Year");
    }
});

// Test Results:
// 1900 -> Not a Leap Year
// 2000 -> Leap Year
// 2024 -> Leap Year
// 2026 -> Not a Leap Year


// TASK 5: FIZZBUZZ CHECK
console.log("========== TASK 5: FIZZBUZZ CHECK ==========");

let fizzNumbers = [15, 9, 10, 7];

fizzNumbers.forEach(function(number) {
    if (number % 3 === 0 && number % 5 === 0) {
        console.log("FizzBuzz");
    } else if (number % 3 === 0) {
        console.log("Fizz");
    } else if (number % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(number);
    }
});

// Test Results:
// 15 -> FizzBuzz
// 9  -> Fizz
// 10 -> Buzz
// 7  -> 7

// Wrong order demonstration:

let wrongFizzNumber = 15;

if (wrongFizzNumber % 3 === 0) {
    console.log("Wrong Order:", "Fizz");
} else if (wrongFizzNumber % 5 === 0) {
    console.log("Buzz");
} else if (
    wrongFizzNumber % 3 === 0 &&
    wrongFizzNumber % 5 === 0
) {
    console.log("FizzBuzz");
}

// Output: Fizz
// Reason: The first condition matches 15,
// so the FizzBuzz condition never executes.


// TASK 6: SWITCH
console.log("========== TASK 6: SWITCH ==========");

// (a) Day Number

let day = Number(prompt("Task 6(a): Enter day number (1-7):"));

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
    case 7:
        console.log("Weekend");
        break;
    default:
        console.log("Invalid day");
}

// (b) Month Number

let month = Number(prompt("Task 6(b): Enter month number (1-12):"));

switch (month) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        console.log("31 days");
        break;

    case 4:
    case 6:
    case 9:
    case 11:
        console.log("30 days");
        break;

    case 2:
        console.log("28 days");
        break;

    default:
        console.log("Invalid month");
}

// Number() converts input into a number
// because switch uses strict comparison (===).


// TASK 7: TERNARY
console.log("========== TASK 7: TERNARY ==========");

// Pass or Fail

let marks = 55;
let result = marks >= 40 ? "Pass" : "Fail";
console.log(result);

// Even or Odd

let number = 8;
let evenOdd = number % 2 === 0 ? "Even" : "Odd";
console.log(evenOdd);

// Delivery Charge

let total = 600;
let deliveryCharge = total >= 500 ? 0 : 40;
console.log("Delivery Charge: " + deliveryCharge);

// Rewrite using if/else

if (marks >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// Nested Ternary

let score = 75;

let grade = score >= 80 ? "A" :
            score >= 40 ? "Pass" : "Fail";

console.log("Grade: " + grade);

// Explanation:
// Nested ternaries are difficult to read
// with multiple conditions.
// if/else if is easier to understand.


// TASK 8: INPUT VALIDATION
console.log("========== TASK 8: INPUT VALIDATION ==========");

let username = prompt("Task 8: Enter your username:");
let errors = "";

if (username === null || username.trim() === "") {
    errors += "Username cannot be empty or cancelled.\n";
} else {
    if (username.length < 3) {
        errors += "Username must be at least 3 characters long.\n";
    }

    if (username.length > 12) {
        errors += "Username cannot be longer than 12 characters.\n";
    }

    if (username.includes(" ")) {
        errors += "Username cannot contain spaces.\n";
    }
}

if (errors === "") {
    console.log("Welcome, " + username + "!");
} else {
    console.error(errors);
}

// Test Results:
// Cancel        -> Empty or cancelled error
// Empty         -> Empty or cancelled error
// "ab"          -> Minimum length error
// "asha sharma" -> Space error
// "asha123"     -> Welcome, asha123!
// 13 letters    -> Maximum length error


// TASK 9: TRUTHY AND FALSY
console.log("========== TASK 9: TRUTHY AND FALSY ==========");

let truthyFalsyValues = [
    0,
    "0",
    "",
    [],
    null,
    NaN,
    "false",
    " "
];

truthyFalsyValues.forEach(function(value) {
    if (value) {
        console.log(value, "-> runs");
    } else {
        console.log(value, "-> does not run");
    }
});

// Test Results:
// 0       -> Falsy
// "0"     -> Truthy
// ""      -> Falsy
// []      -> Truthy
// null    -> Falsy
// NaN     -> Falsy
// "false" -> Truthy
// " "     -> Truthy

// Why if(age) is a bad check:
// Age 0 is falsy, even though it is a valid age.
// Use an explicit check instead.


// TASK 10: DEBUG CHALLENGE
console.log("========== TASK 10: DEBUG CHALLENGE ==========");

let debugAge = 18;

// Mistake 1: Use === for comparison instead of assignment.
if (debugAge === 18) {
    console.log("Exactly 18");
}

// Mistake 2: Write both comparisons completely.
if (debugAge > 12 && debugAge < 20) {
    console.log("Teen");
}

// Mistake 3: Compare both values separately.
if (debugAge === 18 || debugAge === 20) {
    console.log("18 or 20");
}

// Mistake 4: Remove the extra semicolon after if.
if (debugAge >= 18) {
    console.log("Adult");
}

// Mistake 5: Add break to prevent fall-through.
const debugDay = 3;

switch (debugDay) {
    case 1:
        console.log("Mon");
        break;
    case 2:
        console.log("Tue");
        break;
    case 3:
        console.log("Wed");
        break;
}

// Mistake 6: Use number 3 instead of string "3".
// switch uses strict comparison.

// Mistake 7: Add the missing false value.
const debugResult = debugAge >= 18 ? "Adult" : "Minor";
console.log(debugResult);

// Expected Results:
// Exactly 18
// Teen
// 18 or 20
// Adult
// Wed
// Adult


console.log("========== DAY 19 COMPLETED ==========");
