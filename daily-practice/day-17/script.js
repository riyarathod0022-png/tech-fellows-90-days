// ==========================================
// DAY 17 - INTRODUCTION TO JAVASCRIPT
// ==========================================


// TASK 1: Hello JavaScript

console.log("Hello, JavaScript!"); // Prints a normal message
console.info("This is an information message."); // Information message
console.warn("This is a warning message."); // Warning message
console.error("This is an error message."); // Error message


// TASK 2: Script Placement and Defer

console.log(document.querySelector("h1"));

// With defer in head: Prints the h1 element.
// Without defer in head: Prints null because HTML is not ready.
// Just before </body> without defer: Prints the h1 element.


// TASK 3: let and const

{
    const studentName = "Riya";
    let age = 20;
    let isStudent = true;

    console.log(studentName);
    console.log(age);
    console.log(isStudent);

    age = 21; // let allows reassignment
    console.log("Updated age:", age);

    try {
        studentName = "Asha";
    } catch (error) {
        console.error("Task 3 error:", error.message);
    }

    // Error message: Assignment to constant variable.
    // The studentName variable declared with const cannot be reassigned.
}


// TASK 4: undefined

{
    let score;

    console.log("Initial score:", score); // undefined

    score = 10;
    console.log("Updated score:", score); // 10

    let mentor = null;

    console.log("Mentor:", mentor); // null

    // undefined means no value has been assigned.
    // null means an intentionally empty value.
}


// TASK 5: typeof

{
    const student = "Riya";
    const marks = 85;
    const passed = true;
    let result;
    const mentor = null;

    console.log(typeof student); // string
    console.log(typeof marks); // number
    console.log(typeof passed); // boolean
    console.log(typeof result); // undefined
    console.log(typeof mentor); // object

    // Surprising result: typeof null returns "object".
}


// TASK 6: Number Quirks

console.log(0.1 + 0.2); // 0.30000000000000004
console.log(10 / 0); // Infinity
console.log("abc" * 2); // NaN
console.log(Number("42")); // 42
console.log(Number("hello")); // NaN
console.log(typeof NaN); // number

// JavaScript floating-point calculations can have precision issues.
// NaN means Not-a-Number, but its typeof result is number.


// TASK 7: Strings

{
    const doubleQuotes = "Hello JavaScript";
    const singleQuotes = 'JavaScript is easy';
    const apostrophe = "It's my practice task";

    console.log(doubleQuotes);
    console.log(singleQuotes);
    console.log(apostrophe);

    const firstName = "Riya";
    const lastName = "Rathod";

    const fullName = firstName + " " + lastName;

    console.log("Full name:", fullName);
    console.log("Full name length:", fullName.length);

    console.log("5" + 3); // 53
    console.log("5" - 3); // 2

    // + joins strings, while - converts numeric strings into numbers.
}


// TASK 8: Naming Rules

{
    // Invalid: 1stName - variable names cannot start with a digit.
    // Invalid: first-name - hyphens are not allowed in variable names.
    // Invalid: let - reserved keyword cannot be used as a variable name.

    // Valid variable names:
    const firstName = "Riya";
    let _count = 10;
    const $price = 500;

    console.log(firstName, _count, $price);
}


// TASK 9: prompt

{
    const ageAnswer = prompt("Please enter your age:");

    console.log("Original answer type:", typeof ageAnswer);

    const userAge = Number(ageAnswer);

    console.log("Converted age:", userAge);
    console.log("Converted answer type:", typeof userAge);

    const birthYear = 2026 - userAge;

    console.log("Approximate birth year:", birthYear);

    // prompt() returns a string.
    // Number() converts the string into a number.
    // When Cancel is pressed, prompt() returns null.
    // Number(null) becomes 0, so the calculated year becomes 2026.
}


// TASK 10: Debug Challenge

{
    // Mistake 1: Duplicate let age declaration.
    // Error: SyntaxError: Identifier 'age' has already been declared.

    // Mistake 2: Reassigning a const variable city.
    // Error: TypeError: Assignment to constant variable.

    // Mistake 3: Variable name 2ndCourse starts with a digit.
    // Error: SyntaxError: Invalid or unexpected token.

    // Mistake 4: True should be lowercase true.
    // Error: ReferenceError: True is not defined.

    // Mistake 5: nme is an incorrect variable name.
    // Error: ReferenceError: nme is not defined.

    // Mistake 6: console.Log should be console.log.
    // Error: TypeError: console.Log is not a function.


    // Corrected code:

    const studentName = "Asha";

    let age = 20;
    age = 25;

    let city = "Pune";
    city = "Delhi";

    let secondCourse = "Node";

    let isStudent = true;

    console.log("Name: " + studentName);
    console.log("Age: " + age);
    console.log("City: " + city);
    console.log("Course: " + secondCourse);
    console.log("Is Student: " + isStudent);
}

// END OF DAY 17
