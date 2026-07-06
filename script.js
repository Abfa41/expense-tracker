let expenses = [];
let budget = 0;
let editIndex = -1;
let chart = null;

const budgetInput = document.getElementById("budget");
const setBudgetBtn = document.getElementById("setBudgetBtn");

const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const addExpenseBtn = document.getElementById("addExpenseBtn");

const expenseTable = document.getElementById("expenseTable");

const budgetDisplay =
    document.getElementById("budgetDisplay");

const spentDisplay =
    document.getElementById("spentDisplay");

const remainingDisplay =
    document.getElementById("remainingDisplay");

const budgetWarning =
    document.getElementById("budgetWarning");

loadData();

setBudgetBtn.addEventListener("click", () => {

    const value = parseFloat(
        budgetInput.value
    );

    if (isNaN(value) || value < 0) {

        alert("Enter a valid budget.");

        return;

    }

    budget = value;

    saveData();

    updateSummary();

});

addExpenseBtn.addEventListener("click", () => {

    const title = titleInput.value.trim();

    const amount = parseFloat(
        amountInput.value
    );

    const category =
        categoryInput.value;

    const date =
        dateInput.value;

    if (
        !title ||
        isNaN(amount) ||
        amount <= 0 ||
        !date
    ) {

        alert("Please fill all fields.");

        return;

    }

    const expense = {

        title,
        amount,
        category,
        date

    };

    if (editIndex === -1) {

        expenses.push(expense);

    } else {

        expenses[editIndex] = expense;

        editIndex = -1;

        addExpenseBtn.textContent =
            "Add Expense";

    }

    clearForm();

    saveData();

    renderExpenses();

    updateSummary();

    updateChart();

});

function renderExpenses() {

    expenseTable.innerHTML = "";

    expenses.forEach((expense, index) => {

        const row =
            document.createElement("tr");

        row.innerHTML = `
            <td>${expense.title}</td>
            <td>₹${expense.amount}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
            <td>
                <button
                    class="edit-btn"
                    onclick="editExpense(${index})"
                >
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteExpense(${index})"
                >
                    Delete
                </button>
            </td>
        `;

        expenseTable.appendChild(row);

    });

}

function editExpense(index) {

    const expense =
        expenses[index];

    titleInput.value =
        expense.title;

    amountInput.value =
        expense.amount;

    categoryInput.value =
        expense.category;

    dateInput.value =
        expense.date;

    editIndex = index;

    addExpenseBtn.textContent =
        "Update Expense";

}

function deleteExpense(index) {

    expenses.splice(index, 1);

    saveData();

    renderExpenses();

    updateSummary();

    updateChart();

}

function clearForm() {

    titleInput.value = "";

    amountInput.value = "";

    categoryInput.selectedIndex = 0;

    dateInput.value = "";

}

function updateSummary() {

    const totalSpent = expenses.reduce((sum, expense) => {

        return sum + expense.amount;

    }, 0);

    const remaining = budget - totalSpent;

    budgetDisplay.textContent = `₹${budget.toFixed(2)}`;

    spentDisplay.textContent = `₹${totalSpent.toFixed(2)}`;

    remainingDisplay.textContent = `₹${remaining.toFixed(2)}`;

    if (budget > 0 && totalSpent > budget) {

        budgetWarning.textContent =
            "⚠ Budget Exceeded!";

    } else {

        budgetWarning.textContent = "";

    }

}

function updateChart() {

    const categoryTotals = {};

    expenses.forEach(expense => {

        if (!categoryTotals[expense.category]) {

            categoryTotals[expense.category] = 0;

        }

        categoryTotals[expense.category] += expense.amount;

    });

    const labels = Object.keys(categoryTotals);

    const data = Object.values(categoryTotals);

    const ctx =
        document
            .getElementById("expenseChart")
            .getContext("2d");

    if (chart) {

        chart.destroy();

    }

    chart = new Chart(ctx, {

        type: "pie",

        data: {

            labels: labels,

            datasets: [

                {

                    data: data,

                    backgroundColor: [

                        "#3b82f6",
                        "#22c55e",
                        "#f59e0b",
                        "#ef4444",
                        "#8b5cf6",
                        "#06b6d4",
                        "#ec4899"

                    ]

                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

}

function saveData() {

    localStorage.setItem(

        "expenses",

        JSON.stringify(expenses)

    );

    localStorage.setItem(

        "budget",

        budget

    );

}

function loadData() {

    const savedExpenses =
        localStorage.getItem("expenses");

    const savedBudget =
        localStorage.getItem("budget");

    if (savedExpenses) {

        expenses =
            JSON.parse(savedExpenses);

    }

    if (savedBudget) {

        budget =
            parseFloat(savedBudget);

        budgetInput.value =
            budget;

    }

    renderExpenses();

    updateSummary();

    updateChart();

}