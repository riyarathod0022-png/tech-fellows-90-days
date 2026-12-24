// ==========================================
// DAY 24: THE DOM AND EVENTS
// ==========================================


// ==========================================
// TASK 1: SELECTING ELEMENTS
// Prediction: The title will be selected, three notes will be found,
// and a missing element will return null.
// ==========================================

console.log("========== TASK 1: SELECTING ELEMENTS ==========");

const titleById = document.getElementById("title");
const titleByQuery = document.querySelector("#title");

console.log("Title using getElementById:", titleById.textContent);
console.log("Title using querySelector:", titleByQuery.textContent);

const notes = document.querySelectorAll(".note");

console.log("Number of notes:", notes.length);

notes.forEach((note) => {
    console.log("Note:", note.textContent);
});

const missingElement = document.querySelector(".nothing");
console.log("Missing element:", missingElement);

// NodeList does not have a map() method.
// This will produce a TypeError.
try {
    notes.map((note) => note.textContent);
} catch (error) {
    console.log("NodeList map error:", error.message);
}


// ==========================================
// TASK 2: TEXTCONTENT AND INNERHTML
// Prediction: Both paragraphs will show Hello.
// The input value will be read and then cleared.
// ==========================================

console.log("\n========== TASK 2: TEXTCONTENT AND INNERHTML ==========");

titleById.textContent = "Welcome to Day 24 - DOM Events";

notes[0].innerHTML = "Learning <strong>JavaScript</strong>";

notes[1].textContent = "Hello";
notes[2].innerHTML = "Hello";

console.log("TextContent paragraph:", notes[1].textContent);
console.log("InnerHTML paragraph:", notes[2].innerHTML);

const nameInput = document.querySelector("#name-input");

console.log("Input value:", nameInput.value);

nameInput.value = "";


// ==========================================
// TASK 3: ATTRIBUTES AND DATASET
// Prediction: Image, link and button attributes
// will change, and dataset values will be printed.
// ==========================================

console.log("\n========== TASK 3: ATTRIBUTES AND DATASET ==========");

const image = document.querySelector("#sample-image");

image.src = "https://placehold.co/200x120";
image.alt = "Updated Sample Image";

const link = document.querySelector("#sample-link");

link.setAttribute("href", "https://example.com");
link.setAttribute("target", "_blank");

const disabledButton = document.querySelector("#disabled-btn");

disabledButton.disabled = true;

const userCard = document.querySelector("#user-card");

userCard.setAttribute("data-id", "5");
userCard.setAttribute("data-user-name", "Asha");

console.log("User ID:", userCard.dataset.id);
console.log("User Name:", userCard.dataset.userName);


// ==========================================
// TASK 4: STYLES AND CLASSES
// Prediction: Classes will be added, removed and toggled.
// The Dark Mode button will switch the page theme.
// ==========================================

console.log("\n========== TASK 4: STYLES AND CLASSES ==========");

const styleText = document.querySelector("#style-text");

styleText.classList.add("highlight");
styleText.classList.add("big");

styleText.classList.remove("big");

styleText.classList.toggle("highlight");

console.log("Contains highlight:", styleText.classList.contains("highlight"));

const colorBox = document.querySelector("#color-box");

colorBox.style.backgroundColor = "tomato";

const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");

    themeButton.textContent = isDark ? "Light Mode" : "Dark Mode";

    themeButton.setAttribute("aria-pressed", String(isDark));
});


// ==========================================
// TASK 5: CLICK COUNTER
// Prediction: Count will increase by 1 on each click.
// At 10, the Increase button will be disabled.
// If count is declared inside the handler,
// it will reset every time the handler runs.
// ==========================================

console.log("\n========== TASK 5: CLICK COUNTER ==========");

let count = 0;

const plusButton = document.querySelector("#plus-btn");
const resetButton = document.querySelector("#reset-btn");
const countDisplay = document.querySelector("#count");
const counterMessage = document.querySelector("#counter-message");

plusButton.addEventListener("click", () => {
    count++;

    countDisplay.textContent = count;

    if (count === 10) {
        plusButton.disabled = true;
        counterMessage.textContent = "Maximum count reached!";
    }
});

resetButton.addEventListener("click", () => {
    count = 0;

    countDisplay.textContent = count;
    plusButton.disabled = false;
    counterMessage.textContent = "";
});


// ==========================================
// TASK 6: CREATE AND REMOVE ELEMENTS
// Prediction: A new list item will be added
// with a Delete button. Empty input will show an error.
// ==========================================

console.log("\n========== TASK 6: CREATE AND REMOVE ELEMENTS ==========");

const todoInput = document.querySelector("#todo-input");
const addButton = document.querySelector("#add-btn");
const todoList = document.querySelector("#todo-list");
const todoError = document.querySelector("#todo-error");

function addTodo() {
    const taskText = todoInput.value.trim();

    if (taskText === "") {
        todoError.textContent = "Please enter a task!";
        return;
    }

    todoError.textContent = "";

    const li = document.createElement("li");
    li.textContent = taskText;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
        li.remove();
    });

    li.append(deleteButton);
    todoList.append(li);

    todoInput.value = "";
    todoInput.focus();
}

addButton.addEventListener("click", addTodo);


// ==========================================
// TASK 7: EVENTS AND THE EVENT OBJECT
// Prediction: Click and keyboard events will be logged.
// Mouse hover will change the box color.
// Child click will not reach the parent listener
// because stopPropagation() stops bubbling.
// ==========================================

console.log("\n========== TASK 7: EVENTS AND EVENT OBJECT ==========");

const eventButton = document.querySelector("#event-btn");

eventButton.addEventListener("click", (event) => {
    console.log("Event Type:", event.type);
    console.log("Event Target:", event.target);
});

const keyInput = document.querySelector("#key-input");

keyInput.addEventListener("keydown", (event) => {
    console.log("Key Pressed:", event.key);

    if (event.key === "Enter") {
        todoInput.value = keyInput.value;
        addTodo();
        keyInput.value = "";
    }
});

const hoverBox = document.querySelector("#hover-box");

hoverBox.addEventListener("mouseover", () => {
    hoverBox.style.backgroundColor = "lightgreen";
});

hoverBox.addEventListener("mouseout", () => {
    hoverBox.style.backgroundColor = "#d9c6ed";
});

const parentBox = document.querySelector("#parent-box");
const childBox = document.querySelector("#child-box");

parentBox.addEventListener("click", (event) => {
    console.log("Parent Event Target:", event.target);
    console.log("Parent Current Target:", event.currentTarget);
});

childBox.addEventListener("click", (event) => {
    console.log("Child Event Target:", event.target);
    console.log("Child Current Target:", event.currentTarget);

    event.stopPropagation();
});


// ==========================================
// TASK 8: LIVE INPUT
// Prediction: Character count will update while typing.
// Warning class will appear when fewer than 10 characters remain.
// Checkbox will show or hide the password.
// ==========================================

console.log("\n========== TASK 8: LIVE INPUT ==========");

const message = document.querySelector("#message");
const counter = document.querySelector("#char-counter");

message.addEventListener("input", () => {
    const length = message.value.length;

    counter.textContent = `${length} / 100`;

    if (100 - length < 10) {
        counter.classList.add("warning");
    } else {
        counter.classList.remove("warning");
    }
});

const password = document.querySelector("#password");
const showPassword = document.querySelector("#show-password");

showPassword.addEventListener("change", () => {
    password.type = showPassword.checked ? "text" : "password";
});


// ==========================================
// TASK 9: EVENT DELEGATION
// Prediction: Clicking any list item will toggle
// its done class. Newly added items will also work.
// ==========================================

console.log("\n========== TASK 9: EVENT DELEGATION ==========");

const taskList = document.querySelector("#task-list");
const newItemButton = document.querySelector("#new-item-btn");

taskList.addEventListener("click", (event) => {
    const item = event.target.closest("li");

    if (item && taskList.contains(item)) {
        item.classList.toggle("done");
    }
});

let newItemCount = 1;

newItemButton.addEventListener("click", () => {
    const li = document.createElement("li");

    li.textContent = `New Item ${newItemCount}`;

    taskList.append(li);

    newItemCount++;
});


// ==========================================
// TASK 10: BUILD FROM DATA
// Prediction: Five product cards will be created.
// Searching will hide cards that do not match.
// No results will appear when nothing matches.
// ==========================================

console.log("\n========== TASK 10: BUILD FROM DATA ==========");

const products = [
    { name: "Laptop", price: 45000, category: "Electronics" },
    { name: "Mobile", price: 20000, category: "Electronics" },
    { name: "Notebook", price: 100, category: "Stationery" },
    { name: "Headphones", price: 1500, category: "Accessories" },
    { name: "Keyboard", price: 800, category: "Accessories" }
];

const productContainer = document.querySelector("#product-container");
const searchInput = document.querySelector("#search-input");
const noResults = document.querySelector("#no-results");

products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const heading = document.createElement("h3");
    heading.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = `Price: ₹${product.price}`;

    const category = document.createElement("p");
    category.textContent = `Category: ${product.category}`;

    card.append(heading, price, category);

    productContainer.append(card);
});

console.log("Products created:", products.length);

const productCards = document.querySelectorAll(".product-card");

noResults.classList.add("hidden");

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();

    let visibleCount = 0;

    productCards.forEach((card) => {
        const productName = card.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchText)) {
            card.classList.remove("hidden");
            visibleCount++;
        } else {
            card.classList.add("hidden");
        }
    });

    noResults.classList.toggle("hidden", visibleCount !== 0);
});


// ==========================================
// TASK 11: DEBUG CHALLENGE
// Prediction: After fixing all mistakes,
// the button will display Hello, the items
// will get the seen class, input value will
// be read correctly, and the form will not reload.
// ==========================================

console.log("\n========== TASK 11: DEBUG CHALLENGE ==========");

// Mistake 1: The script tag needs defer in the HTML head
// so that page elements exist before JavaScript runs.
// Already fixed in index.html.


// Mistake 2: CSS ID selectors need # before the ID.
const btn = document.querySelector("#btn");


// Mistake 3: Pass the function reference, do not call it immediately.
btn.addEventListener("click", showMessage);

function showMessage() {

    // Mistake 4: innerHTML uses capital HTML.
    document.getElementById("out").innerHTML = "Hello";
}


// Mistake 5: NodeList does not support map().
// Use forEach() instead.
const items = document.querySelectorAll(".item");

items.forEach((item) => item.classList.add("seen"));


// Mistake 6: value is a property, not a function.
const input = document.querySelector("#name");

console.log("Name input value:", input.value);


// Mistake 7: preventDefault() stops the form from reloading the page.
document.querySelector("#contact-form").addEventListener("submit", (e) => {

    e.preventDefault();

    console.log("sent");

});

console.log("\n========== ALL DAY 24 TASKS LOADED ==========");
