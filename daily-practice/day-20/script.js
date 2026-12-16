console.log("========== DAY 20: LOOPS ==========");


// ==========================================
// TASK 1: FOR LOOP
// Prediction: Numbers 1 to 10, then 10 to 1,
// even numbers 2 to 20, and multiples of 5.
// ==========================================

console.log("\n========== TASK 1: FOR LOOP ==========");

console.log("Numbers 1 to 10:");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log("Numbers 10 to 1:");
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

console.log("Even numbers 2 to 20:");
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

console.log("Multiples of 5:");
for (let i = 5; i <= 50; i += 5) {
    console.log(i);
}


// ==========================================
// TASK 2: SUM, AVERAGE AND FACTORIAL
// Prediction: Sum = 5050, even sum = 2550,
// average = 5.5 and factorial = 120.
// ==========================================

console.log("\n========== TASK 2: SUM, AVERAGE AND FACTORIAL ==========");

let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log("Sum of 1 to 100:", sum);

let evenSum = 0;

for (let i = 2; i <= 100; i += 2) {
    evenSum += i;
}
console.log("Sum of even numbers:", evenSum);

let total = 0;

for (let i = 1; i <= 10; i++) {
    total += i;
}

let average = total / 10;
console.log("Average of 1 to 10:", average);

let factorial = 1;

for (let i = 5; i >= 1; i--) {
    factorial *= i;
}
console.log("5 Factorial:", factorial);


// ==========================================
// TASK 3: WHILE LOOP
// Prediction: Doubling starts from 1 and ends
// at 512. Total values = 10.
// Digits in 98765 = 5.
// ==========================================

console.log("\n========== TASK 3: WHILE LOOP ==========");

let n = 1;
let count = 0;

while (n <= 1000) {
    console.log(n);
    count++;
    n *= 2;
}

console.log("Total values printed:", count);

let num = 98765;
let digitCount = 0;

while (num > 0) {
    digitCount++;
    num = Math.floor(num / 10);
}

console.log("Digits in 98765:", digitCount);


// ==========================================
// TASK 4: DO...WHILE MENU
// Prediction: Menu repeats until option 3.
// Invalid options show an error.
// Cancel exits the menu.
// ==========================================

console.log("\n========== TASK 4: DO WHILE MENU ==========");

let choice;

do {
    choice = prompt(
        "Choose an option:\n" +
        "1 = Say Hello\n" +
        "2 = Random Number (1 to 100)\n" +
        "3 = Exit"
    );

    if (choice === null) {
        console.log("Menu cancelled.");
        break;
    }

    switch (Number(choice)) {
        case 1:
            alert("Hello!");
            console.log("Hello!");
            break;

        case 2:
            let randomNumber = Math.floor(Math.random() * 100) + 1;
            alert("Random Number: " + randomNumber);
            console.log("Random Number:", randomNumber);
            break;

        case 3:
            alert("Exiting menu. Goodbye!");
            console.log("Menu exited.");
            break;

        default:
            alert("Invalid option! Please choose 1, 2 or 3.");
            console.log("Invalid option:", choice);
    }

} while (Number(choice) !== 3);


// ==========================================
// TASK 5: BREAK AND CONTINUE
// Prediction: Multiples of 3 are skipped.
// First number divisible by 7 and 9 = 63.
// ==========================================

console.log("\n========== TASK 5: BREAK AND CONTINUE ==========");

console.log("Numbers 1 to 20 (skip multiples of 3):");

for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) {
        continue;
    }

    console.log(i);
}

console.log("First number divisible by 7 and 9:");

for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0 && i % 9 === 0) {
        console.log(i);
        break;
    }
}


// ==========================================
// TASK 6: NESTED LOOPS
// Prediction: A 5x5 multiplication grid,
// right triangle, inverted triangle and
// centered pyramid will be printed.
// ==========================================

console.log("\n========== TASK 6: NESTED LOOPS ==========");

console.log("5 x 5 Multiplication Grid:");

for (let row = 1; row <= 5; row++) {
    let line = "";

    for (let col = 1; col <= 5; col++) {
        line += String(row * col).padStart(4);
    }

    console.log(line);
}

console.log("Right Triangle:");

for (let row = 1; row <= 5; row++) {
    let line = "";

    for (let star = 1; star <= row; star++) {
        line += "*";
    }

    console.log(line);
}

console.log("Inverted Triangle:");

for (let row = 5; row >= 1; row--) {
    let line = "";

    for (let star = 1; star <= row; star++) {
        line += "*";
    }

    console.log(line);
}

console.log("Centered Pyramid:");

let height = 5;

for (let row = 1; row <= height; row++) {
    let line = "";

    for (let space = 1; space <= height - row; space++) {
        line += " ";
    }

    for (let star = 1; star <= (2 * row - 1); star++) {
        line += "*";
    }

    console.log(line);
}


// ==========================================
// TASK 7: LOOPS WITH STRINGS
// Prediction: Reverse string will be displayed,
// Hello World has 3 vowels, and palindrome
// results will be true, true, false, true.
// ==========================================

console.log("\n========== TASK 7: LOOPS WITH STRINGS ==========");

// (a) Reverse a string

let original = "JavaScript";
let reversed = "";

for (let i = original.length - 1; i >= 0; i--) {
    reversed += original[i];
}

console.log("Original string:", original);
console.log("Reversed string:", reversed);


// (b) Count vowels

let text = "Hello World";
let vowels = 0;

for (let i = 0; i < text.length; i++) {
    let ch = text[i].toLowerCase();

    if ("aeiou".includes(ch)) {
        vowels++;
    }
}

console.log("Vowels in Hello World:", vowels);


// (c) Check palindromes

let words = ["madam", "level", "hello", "Madam"];

for (let word of words) {
    let lowerWord = word.toLowerCase();
    let reverseWord = "";

    for (let i = lowerWord.length - 1; i >= 0; i--) {
        reverseWord += lowerWord[i];
    }

    console.log(
        word + " is palindrome:",
        lowerWord === reverseWord
    );
}


// ==========================================
// TASK 8: VALIDATION LOOP
// Prediction: Invalid attempts will be counted.
// Valid input between 1 and 10 will be accepted.
// Cancel will stop the loop.
// ==========================================

console.log("\n========== TASK 8: VALIDATION LOOP ==========");

let validNumber;
let invalidAttempts = 0;

while (true) {
    let input = prompt("Enter a number from 1 to 10:");

    if (input === null) {
        console.log("User cancelled.");
        break;
    }

    if (input.trim() === "") {
        console.log("Error: Input cannot be empty.");
        alert("Please enter a number. Empty input is not allowed.");
        invalidAttempts++;
        continue;
    }

    if (isNaN(Number(input))) {
        console.log("Error: Input must be a number.");
        alert("Please enter a valid number.");
        invalidAttempts++;
        continue;
    }

    let value = Number(input);

    if (value < 1 || value > 10) {
        console.log("Error: Number must be between 1 and 10.");
        alert("Please enter a number between 1 and 10.");
        invalidAttempts++;
        continue;
    }

    validNumber = value;
    console.log("Valid number:", validNumber);
    break;
}

console.log("Total invalid attempts:", invalidAttempts);


// ==========================================
// TASK 9: DIGITS AND PRIMES
// Prediction: Sum of digits = 17,
// reversed number = 54321.
// 17 and 29 are prime; 18 and 1 are not.
// ==========================================

console.log("\n========== TASK 9: DIGITS AND PRIMES ==========");

// (a) Sum of digits

let digitNum = 4823;
let digitSum = 0;

while (digitNum > 0) {
    digitSum += digitNum % 10;
    digitNum = Math.floor(digitNum / 10);
}

console.log("Sum of digits of 4823:", digitSum);


// (b) Reverse a number

let originalNum = 12345;
let reverseNum = 0;
let tempNum = originalNum;

while (tempNum > 0) {
    let digit = tempNum % 10;
    reverseNum = reverseNum * 10 + digit;
    tempNum = Math.floor(tempNum / 10);
}

console.log("Reverse of 12345:", reverseNum);


// (c) Check prime numbers

let numbers = [17, 18, 29, 1];

for (let num of numbers) {
    let isPrime = num > 1;

    for (let i = 2; i * i <= num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    console.log(num + " is prime:", isPrime);
}


// ==========================================
// TASK 10: DEBUG CHALLENGE
// Prediction: To be completed when the
// complete debugging code is provided.
// ==========================================

console.log("\n========== TASK 10: DEBUG CHALLENGE ==========");
console.log("Debug challenge code was not included in the given instructions.");
