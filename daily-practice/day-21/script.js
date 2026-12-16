console.log("========== DAY 21: ARRAYS ==========");


// ==========================================
// TASK 1: CREATE AND ACCESS
// Prediction: First item will be apple,
// last item will be grape and fruits[10]
// will return undefined.
// ==========================================

console.log("\n========== TASK 1: CREATE AND ACCESS ==========");

const fruits = ["apple", "banana", "mango", "orange", "grape"];

console.log("First item:", fruits[0]);
console.log("Last item using length:", fruits[fruits.length - 1]);
console.log("Last item using at(-1):", fruits.at(-1));
console.log("Item at index 10:", fruits[10]);
console.log("Array length:", fruits.length);
console.log("Is array:", Array.isArray(fruits));
console.log("Type:", typeof fruits);


// ==========================================
// TASK 2: ADD AND REMOVE
// Prediction: push and unshift will add items.
// pop and shift will remove items.
// ==========================================

console.log("\n========== TASK 2: ADD AND REMOVE ==========");

const colors = ["red", "blue", "green"];

console.log("Original array:", colors);

colors[1] = "yellow";
console.log("After changing index 1:", colors);

const pushResult = colors.push("purple");
console.log("After push:", colors);
console.log("push() returns:", pushResult);

const popResult = colors.pop();
console.log("After pop:", colors);
console.log("pop() returns:", popResult);

const unshiftResult = colors.unshift("black");
console.log("After unshift:", colors);
console.log("unshift() returns:", unshiftResult);

const shiftResult = colors.shift();
console.log("After shift:", colors);
console.log("shift() returns:", shiftResult);

console.log("push and unshift return the new length.");
console.log("pop and shift return the removed item.");


// ==========================================
// TASK 3: SLICE AND SPLICE
// Prediction: slice will return copies without
// changing the original. splice will change it.
// ==========================================

console.log("\n========== TASK 3: SLICE AND SPLICE ==========");

const numbers = [10, 20, 30, 40, 50];

console.log("Original array:", numbers);

console.log("slice(1, 4):", numbers.slice(1, 4));
console.log("slice(-2):", numbers.slice(-2));
console.log("slice():", numbers.slice());

console.log("After slice methods:", numbers);

const removedOne = numbers.splice(2, 1);
console.log("splice(2, 1) removed:", removedOne);
console.log("Array after first splice:", numbers);

const removedNone = numbers.splice(1, 0, 99);
console.log("splice(1, 0, 99) removed:", removedNone);
console.log("Array after second splice:", numbers);

const removedTwo = numbers.splice(0, 2, "a", "b");
console.log('splice(0, 2, "a", "b") removed:', removedTwo);
console.log("Array after third splice:", numbers);

console.log("slice() does not change the original array.");
console.log("splice() changes the original array.");


// ==========================================
// TASK 4: SEARCHING
// Prediction: indexOf gives the position or -1.
// includes gives true or false.
// Same name will not be added twice.
// ==========================================

console.log("\n========== TASK 4: SEARCHING ==========");

const names = ["Asha", "Ravi", "Meena"];

console.log("Original names:", names);

console.log("Ravi index:", names.indexOf("Ravi"));
console.log("Rahul index:", names.indexOf("Rahul"));

console.log("Is Meena present:", names.includes("Meena"));
console.log("Is Rahul present:", names.includes("Rahul"));

const newName = "Rahul";

if (!names.includes(newName)) {
    names.push(newName);
    console.log(newName, "added successfully.");
} else {
    console.log(newName, "already exists.");
}

if (!names.includes(newName)) {
    names.push(newName);
    console.log(newName, "added successfully.");
} else {
    console.log(newName, "already exists.");
}

console.log("Final names array:", names);


// ==========================================
// TASK 5: REFERENCE TRAP
// Prediction: a and b refer to the same array.
// Spread and slice will create separate copies.
// ==========================================

console.log("\n========== TASK 5: REFERENCE TRAP ==========");

const a = [1, 2, 3];
const b = a;

b.push(4);

console.log("Array a after changing b:", a);
console.log("Array b:", b);

const spreadCopy = [...a];
const sliceCopy = a.slice();

spreadCopy.push(5);
sliceCopy[0] = 100;

console.log("Original array a:", a);
console.log("Spread copy:", spreadCopy);
console.log("Slice copy:", sliceCopy);

console.log("[1, 2] === [1, 2]:", [1, 2] === [1, 2]);
console.log("a === b:", a === b);

console.log("a and b refer to the same array.");
console.log("Spread and slice create separate shallow copies.");
console.log("Two separate arrays are not equal by reference.");


// ==========================================
// TASK 6: JOIN, SPLIT AND CONCAT
// Prediction: split will create an array.
// join will convert it into a string.
// Words will be reversed.
// ==========================================

console.log("\n========== TASK 6: JOIN, SPLIT AND CONCAT ==========");

const colorsText = "red,green,blue";

const colorArray = colorsText.split(",");

console.log("After split:", colorArray);
console.log("After join:", colorArray.join(" - "));

const firstArray = ["apple", "banana"];
const secondArray = ["mango", "orange"];

const combinedArray = firstArray.concat(secondArray);
console.log("Using concat:", combinedArray);

const spreadArray = [...firstArray, ...secondArray];
console.log("Using spread:", spreadArray);

const sentence = "I love JavaScript";

const reversedSentence = sentence.split(" ").reverse().join(" ");

console.log("Original sentence:", sentence);
console.log("Reversed words:", reversedSentence);


// ==========================================
// TASK 7: SORTING
// Prediction: Default sort will sort numbers
// as text. Comparator will sort numerically.
// Capital letters come before lowercase.
// ==========================================

console.log("\n========== TASK 7: SORTING ==========");

const nums = [10, 9, 1, 100];

const defaultSorted = [...nums].sort();
console.log("Default sort:", defaultSorted);

const ascending = [...nums].sort((a, b) => a - b);
console.log("Ascending order:", ascending);

const descending = [...nums].sort((a, b) => b - a);
console.log("Descending order:", descending);

console.log("Original numbers:", nums);

const namesToSort = ["banana", "apple", "Cherry"];

namesToSort.sort();

console.log("Sorted names:", namesToSort);

console.log("Default sort compares values as strings.");
console.log("Capital letters come before lowercase letters.");
console.log("sort() changes the original array.");


// ==========================================
// TASK 8: LOOPS WITH ARRAYS
// Prediction: Sum will be 396, average 66,
// highest 91, lowest 33 and 5 marks will pass.
// ==========================================

console.log("\n========== TASK 8: LOOPS WITH ARRAYS ==========");

const marks = [72, 45, 88, 91, 33, 67];

let sum = 0;
let highest = marks[0];
let lowest = marks[0];
let passCount = 0;

const passed = [];

for (let i = 0; i < marks.length; i++) {

    sum += marks[i];

    if (marks[i] > highest) {
        highest = marks[i];
    }

    if (marks[i] < lowest) {
        lowest = marks[i];
    }

    if (marks[i] >= 40) {
        passCount++;
        passed.push(marks[i]);
    }
}

const average = sum / marks.length;

console.log("Marks:", marks);
console.log("Sum:", sum);
console.log("Average:", average);
console.log("Highest mark:", highest);
console.log("Lowest mark:", lowest);
console.log("Passed students:", passCount);
console.log("Passed marks:", passed);

console.log("--- Using for loop ---");

for (let i = 0; i < marks.length; i++) {
    console.log("Index:", i, "Mark:", marks[i]);
}

console.log("--- Using for...of loop ---");

for (const mark of marks) {
    console.log("Mark:", mark);
}


// ==========================================
// TASK 9: 2D ARRAY
// Prediction: Student totals will be 240,
// 220 and 275. Highest mark will be 95.
// ==========================================

console.log("\n========== TASK 9: 2D ARRAY ==========");

const scores = [
    [80, 90, 70],
    [60, 75, 85],
    [95, 88, 92]
];

console.log("Complete scores:", scores);

let highestMark = scores[0][0];
let highestRow = 0;
let highestColumn = 0;

// Print each row and student total

for (let row = 0; row < scores.length; row++) {

    console.log("Student", row + 1, "scores:", scores[row]);

    let total = 0;

    for (let col = 0; col < scores[row].length; col++) {

        total += scores[row][col];

        if (scores[row][col] > highestMark) {
            highestMark = scores[row][col];
            highestRow = row;
            highestColumn = col;
        }
    }

    console.log("Student", row + 1, "total:", total);
}

// Calculate subject averages

for (let col = 0; col < scores[0].length; col++) {

    let columnTotal = 0;

    for (let row = 0; row < scores.length; row++) {
        columnTotal += scores[row][col];
    }

    const subjectAverage = columnTotal / scores.length;

    console.log("Subject", col + 1, "average:", subjectAverage.toFixed(2));
}

console.log("Highest mark:", highestMark);
console.log("Student row:", highestRow + 1);
console.log("Subject column:", highestColumn + 1);


// ==========================================
// TASK 10: DESTRUCTURING AND SWAP
// Prediction: first = 1, second = 2,
// rest = [3, 4, 5]. Values will swap.
// ==========================================

console.log("\n========== TASK 10: DESTRUCTURING AND SWAP ==========");

const [first, second, ...rest] = [1, 2, 3, 4, 5];

console.log("First:", first);
console.log("Second:", second);
console.log("Rest:", rest);

let x = 10;
let y = 20;

console.log("Before swap - x:", x, "y:", y);

[x, y] = [y, x];

console.log("After swap - x:", x, "y:", y);


console.log("\n========== DAY 21 TASKS 1-10 COMPLETED ==========");
