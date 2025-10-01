document.addEventListener("DOMContentLoaded", () => {
    const expenseForm = document.getElementById("expense-form");
    const expenseList = document.getElementById("expense-list");
    const totalAmount = document.getElementById("total-amount");

    let expenses = [];

    expenseForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("expense-name").value;
        const amount = parseFloat(document.getElementById("expense-amount").value);
        const category = document.getElementById("expense-category").value;
        const date = document.getElementById("expense-date").value;
        const expense = { id: Date.now(), name, amount, category, date };

        expenses.push(expense);
        displayExpenses();
        expenseForm.reset();
    });

    function displayExpenses() {
        expenseList.innerHTML = "";
        let total = 0;
        expenses.forEach(expense => {
            total += expense.amount;
            const row = document.createElement("tr");
            row.innerHTML = `<td>${expense.name}</td>
                             <td>₹${expense.amount.toFixed(2)}</td>
                             <td>${expense.category}</td>
                             <td>${expense.date}</td>
                             <td>
                               <button onclick="deleteExpense(${expense.id})">Delete</button>
                             </td>`;
            expenseList.appendChild(row);
        });
        totalAmount.textContent = total.toFixed(2);
    }

    window.deleteExpense = function(id) {
        expenses = expenses.filter(exp => exp.id !== id);
        displayExpenses();
    };
});
