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

const form = document.querySelector('#expense-form');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log('Form submitted');
    console.log('Event', event)
    console.log('Event', event.target[0].innerText)
});

console.log('hello');