//Expense list
const expenses = [
    {
        id: 1,
        description: "Lunch",
        amount: 500,
        category: "Food",
        date: "2026-09-03"
    },

    {
        id: 2,
        description: "Uber",
        amount: 250,
        category: "Transport",
        date: "2026-09-02"
    }
];

const form = document.querySelector("#expense-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    console.log("Form submitted");
});

console.log('hello');