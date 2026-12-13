// ==========================================
// DAY 18: OPERATORS, TYPE CONVERSION AND STRINGS
// Tech Fellows - 90 Day MERN Internship
// ==========================================


// ==========================================
// TASK 1: ARITHMETIC OPERATORS
// ==========================================

// Prediction: Addition 22, subtraction 12,
// multiplication 85, division 3.4,
// remainder 2, exponent 1419857.

console.log("========== TASK 1: ARITHMETIC ==========");

let a = 17;
let b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Remainder:", a % b);
console.log("Exponent:", a ** b);

// Prediction: Even numbers are divisible by 2.
// Actual result: 1,3,5,7,9 are odd and 2,4,6,8,10 are even.

console.log("Even and Odd Numbers:");

for (let n = 1; n <= 10; n++) {
    if (n % 2 === 0) {
        console.log(n, "is Even");
    } else {
        console.log(n, "is Odd");
    }
}


// ==========================================
// TASK 2: INCREMENT AND DECREMENT
// ==========================================

// Prediction: count changes from 5 to 6, 7, 6.
// count++ prints old value; ++count prints new value.
// Actual results: 6 and 8.

console.log("========== TASK 2: INCREMENT ==========");

let count = 5;

count++;
console.log("After count++:", count);

++count;
console.log("After ++count:", count);

count--;
console.log("After count--:", count);

console.log("Post-increment:", count++);
console.log("Pre-increment:", ++count);

// Difference:
// count++ returns the old value first.
// ++count increases the value first and then returns it.


// ==========================================
// TASK 3: ASSIGNMENT OPERATORS
// ==========================================

// Prediction: 120, 110, 220, 55, 6, 36.
// Actual results should match these values.

console.log("========== TASK 3: ASSIGNMENT ==========");

let total = 100;

total += 20;
console.log("After += 20:", total);

total -= 10;
console.log("After -= 10:", total);

total *= 2;
console.log("After *= 2:", total);

total /= 4;
console.log("After /= 4:", total);

total %= 7;
console.log("After %= 7:", total);

total **= 2;
console.log("After **= 2:", total);


// ==========================================
// TASK 4: OPERATOR PRECEDENCE
// ==========================================

// Prediction: 14, 20, 3, 512, 25, 4.
// Actual results should match these values.

console.log("========== TASK 4: PRECEDENCE ==========");

console.log("2 + 3 * 4 =", 2 + 3 * 4);
console.log("(2 + 3) * 4 =", (2 + 3) * 4);
console.log("10 - 4 - 3 =", 10 - 4 - 3);
console.log("2 ** 3 ** 2 =", 2 ** 3 ** 2);
console.log("10 / 2 * 5 =", 10 / 2 * 5);
console.log("8 % 3 * 2 =", 8 % 3 * 2);


// ==========================================
// TASK 5: COMPARISON OPERATORS
// ==========================================

// Prediction:
// true, false, true, false, true, false,
// false, true, true, false.

console.log("========== TASK 5: COMPARISON ==========");

console.log('5 == "5":', 5 == "5");
console.log('5 === "5":', 5 === "5");
console.log("0 == false:", 0 == false);
console.log("0 === false:", 0 === false);
console.log("null == undefined:", null == undefined);
console.log("null === undefined:", null === undefined);
console.log("NaN === NaN:", NaN === NaN);

console.log('"apple" < "banana":', "apple" < "banana");
console.log('"10" < "9":', "10" < "9");
console.log("10 < 9:", 10 < 9);

// Explanation:
// == compares values after type conversion.
// === compares value and type.
// NaN is not equal to itself.
// Strings are compared alphabetically.


 // ==========================================
// TASK 6: LOGICAL OPERATORS AND FALSY VALUES
// ==========================================

// Prediction:
// true, true, false, Guest, 10, 0, none.
// Falsy: false, 0, "", null, undefined, NaN.

console.log("========== TASK 6: LOGICAL OPERATORS ==========");

let age = 20;
let hasId = true;

console.log("Age >= 18 && hasId:", age >= 18 && hasId);
console.log("Age < 18 || hasId:", age < 18 || hasId);
console.log("!hasId:", !hasId);

console.log('"" || "Guest":', "" || "Guest");
console.log("0 || 10:", 0 || 10);
console.log("0 ?? 10:", 0 ?? 10);
console.log('null ?? "none":', null ?? "none");

// Prediction: First six values are false.
// Last three values are true.

console.log("Boolean conversions:");

console.log("false:", Boolean(false));
console.log("0:", Boolean(0));
console.log('"":', Boolean(""));
console.log("null:", Boolean(null));
console.log("undefined:", Boolean(undefined));
console.log("NaN:", Boolean(NaN));
console.log('"0":', Boolean("0"));
console.log('" ":', Boolean(" "));
console.log("[]:", Boolean([]));
console.log("{}:", Boolean({}));

// Actual result:
// Falsy: false, 0, "", null, undefined, NaN.
// Truthy: "0", " ", [], {}.


// ==========================================
// TASK 7: TYPE CONVERSION
// ==========================================

// Prediction:
// 0, 42, NaN, 42, 3.14, 1, 0, NaN.
// "53", 2, 10, 2.

console.log("========== TASK 7: TYPE CONVERSION ==========");

console.log('Number(""):', Number(""));
console.log('Number(" 42 "):', Number(" 42 "));
console.log('Number("42px"):', Number("42px"));
console.log('parseInt("42px"):', parseInt("42px"));
console.log('parseFloat("3.14abc"):', parseFloat("3.14abc"));
console.log("Number(true):", Number(true));
console.log("Number(null):", Number(null));
console.log("Number(undefined):", Number(undefined));

console.log('"5" + 3:', "5" + 3);
console.log('"5" - 3:', "5" - 3);
console.log('"5" * "2":', "5" * "2");
console.log("true + 1:", true + 1);

// Learning:
// + joins strings when one operand is a string.
// -, * and / perform numeric calculations.
// Convert values when numeric addition is required.


// ==========================================
// TASK 8: MATH AND NUMBERS
// ==========================================

// Prediction:
// 5, 4, 5, -4, 9, 9, 7.
// Random numbers will be between 1 and 10.
// toFixed(2) gives 3.14 and type string.

console.log("========== TASK 8: MATH AND NUMBERS ==========");

console.log("Math.round(4.5):", Math.round(4.5));
console.log("Math.floor(4.9):", Math.floor(4.9));
console.log("Math.ceil(4.1):", Math.ceil(4.1));
console.log("Math.trunc(-4.9):", Math.trunc(-4.9));
console.log("Math.max(3, 9, 1):", Math.max(3, 9, 1));
console.log("Math.sqrt(81):", Math.sqrt(81));
console.log("Math.abs(-7):", Math.abs(-7));

console.log("Five random numbers:");

for (let i = 1; i <= 5; i++) {
    let randomNumber = Math.floor(Math.random() * 10) + 1;
    console.log("Random number", i, ":", randomNumber);
}

console.log("(3.14159).toFixed(2):", (3.14159).toFixed(2));
console.log("Type of toFixed:", typeof (3.14159).toFixed(2));

// Actual result: toFixed() returns a string.


// ==========================================
// TASK 9: TEMPLATE LITERALS
// ==========================================

// Prediction:
// Both methods print the same personal introduction.
// Template literal also calculates next year's age.

console.log("========== TASK 9: TEMPLATE LITERALS ==========");

const name = "Asha";
const personAge = 20;
const city = "Vapi";

// Using string concatenation
console.log(
    "My name is " + name +
    ", I am " + personAge +
    " years old and I live in " + city + "."
);

// Using template literal
console.log(
    `My name is ${name}, I am ${personAge} years old and I live in ${city}.`
);

// Next year's age
console.log(`Next year I will be ${personAge + 1} years old.`);

// Multi-line template literal
const address = `123 Main Road
Near City Center
Vapi, Gujarat`;

console.log("My Address:");
console.log(address);


// ==========================================
// TASK 10: STRING METHODS
// ==========================================

// Prediction:
// Original length 19, trimmed length 17.
// slice(0,10) = JavaScript
// slice(-3) = Fun
// indexOf("is") = 11
// includes, startsWith, endsWith = true
// replace = JavaScript is Awesome
// split = ["JavaScript", "is", "Fun"]
// repeat = HaHaHa

console.log("========== TASK 10: STRING METHODS ==========");

const raw = " JavaScript is Fun ";
const text = raw.trim();

console.log("Original length:", raw.length);
console.log("Trimmed length:", text.length);

console.log("slice(0, 10):", text.slice(0, 10));
console.log("slice(-3):", text.slice(-3));
console.log('indexOf("is"):', text.indexOf("is"));
console.log('includes("Fun"):', text.includes("Fun"));
console.log('startsWith("Java"):', text.startsWith("Java"));
console.log('endsWith("Fun"):', text.endsWith("Fun"));

console.log(
    'replace("Fun", "Awesome"):',
    text.replace("Fun", "Awesome")
);

console.log('split(" "):', text.split(" "));
console.log('"Ha".repeat(3):', "Ha".repeat(3));

console.log("Original text again:", text);

// Actual result:
// Original text remains "JavaScript is Fun".
// Strings are immutable; methods return new strings.


// ==========================================
// TASK 11: STRING PATTERNS
// ==========================================

// Prediction:
// aSHA becomes Asha.
// Phone becomes 98XXXXXX10.
// Invoice becomes INV-0027.

console.log("========== TASK 11: PATTERNS ==========");

// (a) Fix the name
const rawName = " aSHA ";

const cleanName = rawName.trim().toLowerCase();
const formattedName =
    cleanName.charAt(0).toUpperCase() + cleanName.slice(1);

console.log("Formatted name:", formattedName);

// (b) Mask phone number
const phone = "9876543210";

const maskedPhone =
    phone.slice(0, 2) +
    "X".repeat(phone.length - 4) +
    phone.slice(-2);

console.log("Masked phone:", maskedPhone);

// (c) Invoice number with padding
const invoiceNumber = 27;

const invoice = "INV-" + String(invoiceNumber).padStart(4, "0");

console.log("Invoice number:", invoice);


// ==========================================
// TASK 12: DEBUG CHALLENGE
// ==========================================

// Prediction:
// 15, true, Hello Asha, 46.68,
// true, It's a "test" don't.

// Seven corrections:
// 1. Convert string to number before addition.
// 2. Use strict equality.
// 3. Store the formatted name instead of ignoring the result.
// 4. Use trim() with parentheses.
// 5. Convert toFixed() result to number before addition.
// 6. Use rounding to avoid floating-point comparison problems.
// 7. Fix the invalid quotation marks in the last statement.

console.log("========== TASK 12: DEBUG CHALLENGE ==========");

const debugA = "10";
const debugB = 5;

// Mistake 1 fixed: Number() converts "10" to 10.
console.log(Number(debugA) + debugB);

// Mistake 2 fixed: Use strict equality with matching types.
console.log(debugA === "10");

// Mistake 3 fixed: Store the formatted name.
// Mistake 4 fixed: trim() must be called with parentheses.
const userName = " asha ".trim();

const formattedUserName =
    userName.charAt(0).toUpperCase() +
    userName.slice(1).toLowerCase();

console.log("Hello " + formattedUserName);

// Mistake 5 fixed: toFixed() returns a string.
// Convert it back to a number before adding.
const percent = 45.678;

console.log(Number(percent.toFixed(2)) + 1);

// Mistake 6 fixed: Round before comparing floating-point values.
console.log(Number((0.1 + 0.2).toFixed(1)) === 0.3);

// Mistake 7 fixed: Use double quotes to handle apostrophes.
console.log("It's" + ' a "test"' + " don't");


// ==========================================
// DAY 18: ALL TASKS COMPLETED
// ==========================================

console.log("========== DAY 18 COMPLETED ==========");
