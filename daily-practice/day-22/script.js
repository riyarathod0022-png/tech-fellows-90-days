console.log("========== DAY 22: OBJECTS ==========");


// TASK 1: CREATE AN OBJECT

console.log("\n========== TASK 1: CREATE AN OBJECT ==========");

// Prediction: Each property will print its value,
// the complete object will print, and typeof will return "object".

const student = {
    name: "Riya",
    age: 20,
    city: "Vapi",
    isStudent: true,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Vapi",
        pincode: 396191
    }
};

console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("City:", student.city);
console.log("Is Student:", student.isStudent);
console.log("Skills:", student.skills);
console.log("Address:", student.address);
console.log("Whole Object:", student);
console.log("Type of student:", typeof student);


// TASK 2: BRACKET NOTATION

console.log("\n========== TASK 2: BRACKET NOTATION ==========");

// Prediction: Bracket notation will access properties.
// student.key will search for a property literally named "key".

console.log("Name using brackets:", student["name"]);

const key = "age";

console.log("Age using variable key:", student[key]);
console.log("student.key:", student.key);

student["favourite color"] = "Purple";

console.log("Favourite Color:", student["favourite color"]);
console.log("Missing Property:", student.email);


// TASK 3: ADD, CHANGE AND DELETE

console.log("\n========== TASK 3: ADD, CHANGE AND DELETE ==========");

// Prediction: Email will be added, age will change,
// and city will be deleted from the object.

student.email = "riya@example.com";

console.log("After adding email:", student);

student.age = 21;

console.log("After changing age:", student);

delete student.city;

console.log("After deleting city:", student);

console.log("Has email:", "email" in student);
console.log("Has own city property:", Object.hasOwn(student, "city"));

// Prediction: Reassigning a const variable will cause an error.
// Error: TypeError: Assignment to constant variable.
// student = {};


// TASK 4: NESTED DATA AND OPTIONAL CHAINING

console.log("\n========== TASK 4: NESTED DATA AND OPTIONAL CHAINING ==========");

// Prediction: Address city and second skill will print.
// Accessing job.title directly will cause a TypeError.

console.log("Address City:", student.address.city);
console.log("Second Skill:", student.skills[1]);

// Error: TypeError: Cannot read properties of undefined (reading 'title')
// console.log(student.job.title);

console.log("Job Title:", student.job?.title);

const jobTitle = student.job?.title ?? "Unknown";

console.log("Job Title with default value:", jobTitle);


// TASK 5: KEYS, VALUES AND ENTRIES

console.log("\n========== TASK 5: KEYS, VALUES AND ENTRIES ==========");

// Prediction: Object methods will return keys, values and entries.
// Both loops will display all product properties.

const product = {
    name: "Laptop",
    price: 55000,
    stock: 12,
    category: "Electronics"
};

console.log("Keys:", Object.keys(product));
console.log("Values:", Object.values(product));
console.log("Entries:", Object.entries(product));

console.log("Number of properties:", Object.keys(product).length);

console.log("Using for...in:");

for (const key in product) {
    console.log(key, ":", product[key]);
}

console.log("Using Object.entries:");

for (const [key, value] of Object.entries(product)) {
    console.log(key, ":", value);
}

let productDetails = [];

for (const [key, value] of Object.entries(product)) {
    productDetails.push(`${key}: ${value}`);
}

console.log("Product Details:", productDetails.join(" | "));


// TASK 6: ARRAY OF OBJECTS

console.log("\n========== TASK 6: ARRAY OF OBJECTS ==========");

// Prediction: Four student names will print.
// The highest scorer will be found.
// Push and splice will update the array.

const students = [
    { name: "Riya", marks: 85 },
    { name: "Krutisha", marks: 92 },
    { name: "Diya", marks: 78 },
    { name: "Nirali", marks: 88 }
];

console.log("All Student Names:");

for (const studentItem of students) {
    console.log(studentItem.name);
}

const highestScorer = students.reduce((highest, current) => {
    return current.marks > highest.marks ? current : highest;
});

console.log("Highest Scorer:", highestScorer);

console.log("Original Students:");
console.table(students);

students.push({ name: "Rutika", marks: 95 });

console.log("After adding a student:");
console.table(students);

const removeIndex = students.findIndex(
    studentItem => studentItem.name === "Diya"
);

if (removeIndex !== -1) {
    students.splice(removeIndex, 1);
}

console.log("After removing Diya:");
console.table(students);


// TASK 7: SORTING OBJECTS

console.log("\n========== TASK 7: SORTING OBJECTS ==========");

// Prediction: Spread will create a new array.
// Sorting the copies will not change the original array.

const studentsByMarks = [...students];

studentsByMarks.sort((a, b) => b.marks - a.marks);

console.log("Sorted by Marks (Highest to Lowest):");
console.table(studentsByMarks);

const studentsByName = [...students];

studentsByName.sort((a, b) => a.name.localeCompare(b.name));

console.log("Sorted by Name (A to Z):");
console.table(studentsByName);

console.log("Original Array (Order Unchanged):");
console.table(students);


// TASK 8: COPYING AND MERGING

console.log("\n========== TASK 8: COPYING AND MERGING ==========");

// Prediction: b and a refer to the same object,
// so changing b.x will also change a.x.

const a = { x: 1 };
const b = a;

b.x = 2;

console.log("Original a:", a);

const copiedObject = { ...a };

copiedObject.x = 10;

console.log("Spread Copy:", copiedObject);
console.log("Original a after spread copy change:", a);

const defaults = {
    theme: "light",
    fontSize: 16
};

const settings = {
    ...defaults,
    theme: "dark"
};

console.log("Merged Settings:", settings);

const olderStudent = {
    ...student,
    age: student.age + 1
};

console.log("Student with increased age:", olderStudent);

const copy = { ...student };

copy.address.city = "Surat";

console.log("Spread Copy Address:", copy.address);
console.log("Original Address:", student.address);

// Prediction: Spread makes only a shallow copy,
// so the nested address is shared.

const deepCopy = structuredClone(student);

deepCopy.address.city = "Mumbai";

console.log("Deep Copy Address:", deepCopy.address);
console.log("Original Address after structuredClone:", student.address);


// TASK 9: JSON

console.log("\n========== TASK 9: JSON ==========");

// Prediction: JSON.stringify will convert the object into text.
// JSON.parse will convert valid JSON text back into an object.

const jsonText = JSON.stringify(student);

console.log("JSON Text:", jsonText);

console.log("Indented JSON:");
console.log(JSON.stringify(student, null, 2));

const parsedStudent = JSON.parse(jsonText);

console.log("Parsed Student Name:", parsedStudent.name);

// Prediction: Single quotes are invalid in JSON.
// Error: SyntaxError: Expected property name or '}' in JSON at position 1
// JSON.parse("{'a': 1}");

student.temporary = undefined;

console.log("JSON with undefined property:", JSON.stringify(student));

console.log("Temporary property exists:", "temporary" in student);


// TASK 10: WORD COUNTER

console.log("\n========== TASK 10: WORD COUNTER ==========");

// Prediction: Each word will be counted.
// Apple will have the highest count.

const text = "apple banana apple mango banana apple";

const words = text.split(" ");

const counts = {};

for (const word of words) {
    counts[word] = (counts[word] || 0) + 1;
}

console.log("Word Counts:", counts);

let mostFrequentWord = "";
let highestCount = 0;

for (const word in counts) {
    if (counts[word] > highestCount) {
        highestCount = counts[word];
        mostFrequentWord = word;
    }
}

console.log("Most Frequent Word:", mostFrequentWord);
console.log("Frequency:", highestCount);


// TASK 11: DEBUG CHALLENGE

console.log("\n========== TASK 11: DEBUG CHALLENGE ==========");

// Prediction: After fixing all 7 mistakes,
// the student object and its properties will work correctly.

// Mistake 1: Semicolon after age replaced with a comma.
// Reason: Object properties must be separated by commas.

const debugStudent = {
    name: "Asha",
    age: 20,
    skills: ["HTML", "CSS"],
    address: { city: "Pune" }
};

// Mistake 2: name() changed to name.
// Reason: name is a property, not a function.

console.log("Name:", debugStudent.name);

// Mistake 3: Age changed to age.
// Reason: JavaScript property names are case-sensitive.

console.log("Age:", debugStudent.age);

const debugKey = "city";

// Mistake 4: address.key changed to address[debugKey].
// Reason: Bracket notation uses the variable's value.

console.log("City:", debugStudent.address[debugKey]);

// Mistake 5: Optional chaining added.
// Reason: job does not exist, so direct title access causes an error.

console.log("Job Title:", debugStudent.job?.title);

// Mistake 6: Spread creates a separate shallow copy.
// Reason: Direct assignment would make both variables refer to the same object.

const debugCopy = { ...debugStudent };

debugCopy.name = "Ravi";

console.log("Original Name:", debugStudent.name);
console.log("Copy Name:", debugCopy.name);

// Mistake 7: JSON.stringify used for value comparison.
// Reason: Two separately created objects are not equal by reference.

if (
    JSON.stringify(debugStudent) ===
    JSON.stringify({ ...debugStudent, name: "Asha" })
) {
    console.log("Same values");
} else {
    console.log("Different values");
}

console.log("\n========== DAY 22 COMPLETED ==========");
