// script.js - Expense Tracker Application

// DOM Elements
const balanceElement = document.getElementById('balance');
const transactionForm = document.getElementById('transactionForm');
const transactionList = document.getElementById('transactionList');
const nameInput = document.getElementById('transactionName');
const amountInput = document.getElementById('transactionAmount');
const typeSelect = document.getElementById('transactionType');

// Array to hold all transactions
let transactions = [];

// Load transactions from localStorage when page loads
function init() {
    const storedTransactions = JSON.parse(localStorage.getItem('transactions'));
    if (storedTransactions) {
        transactions = storedTransactions;
    }
    updateUI();
}

// Update the balance and transaction history display
function updateUI() {
    transactionList.innerHTML = '';
    
    let totalBalance = 0;
    
    if (transactions.length === 0) {
        transactionList.innerHTML = '<li class="empty-state"><p>No transactions yet. Add your first transaction!</p></li>';
    } else {
        transactions.forEach(transaction => {
            const signedAmount = transaction.type === 'income' ? transaction.amount : -transaction.amount;
            totalBalance += signedAmount;

            const listItem = document.createElement('li');
            listItem.classList.add('transaction-item', transaction.type);
            
            listItem.innerHTML = `
                <div class="transaction-details">
                    <div class="transaction-name">${transaction.name}</div>
                    <div class="transaction-type">${transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}</div>
                </div>
                <div class="transaction-amount ${transaction.type}">
                    ${transaction.type === 'income' ? '+' : '-'} $${transaction.amount.toFixed(2)}
                </div>
                <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">×</button>
            `;
            
            transactionList.appendChild(listItem);
        });
    }
    
    balanceElement.textContent = Math.abs(totalBalance).toFixed(2);
    
    // Color code balance based on positive/negative value
    if (totalBalance >= 0) {
        balanceElement.parentElement.classList.remove('balance-negative');
        balanceElement.parentElement.classList.add('balance-positive');
    } else {
        balanceElement.parentElement.classList.remove('balance-positive');
        balanceElement.parentElement.classList.add('balance-negative');
    }
    
    saveTransactions();
}

// Handle form submission for new transactions
transactionForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    let amount = parseFloat(amountInput.value);
    const type = typeSelect.value;
    
    // Validate inputs
    if (name === '' || isNaN(amount) || amount <= 0) {
        alert('Please enter a valid name and amount greater than zero.');
        return;
    }
    
    // Ensure expenses are positive values
    if (type === 'expense' && amount < 0) {
        amount = Math.abs(amount);
    }

    // Create new transaction object
    const newTransaction = {
        id: generateID(),
        name,
        amount,
        type,
        date: new Date().toISOString()
    };

    transactions.push(newTransaction);
    
    // Reset form and update UI
    nameInput.value = '';
    amountInput.value = '';
    updateUI();
});

// Generate unique ID for transactions
function generateID() {
    return Date.now() + Math.floor(Math.random() * 1000000);
}

// Save transactions to localStorage
function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Delete a transaction by ID
function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateUI();
}

// Initialize app on page load
init();