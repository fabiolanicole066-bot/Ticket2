function validateWithdrawal() {
    const balance = parseFloat(document.getElementById("balance").value);
    const amount = parseFloat(document.getElementById("amount").value);
    const result = document.getElementById("result");

    // Validación básica
    if (isNaN(balance) || isNaN(amount)) {
        result.innerText = "Please enter valid numbers.";
        result.style.color = "orange";
        return;
    }

    // Regla 1: Balance negativo → cuenta bloqueada
    if (balance < 0) {
        result.innerText = "Account blocked due to negative balance.";
        result.style.color = "red";
        return;
    }

    // Regla 2: Retiro mayor al saldo → denegado
    if (amount > balance) {
        result.innerText = "Transaction denied: insufficient funds.";
        result.style.color = "red";
        return;
    }

    // Regla 3: Todo válido → retiro permitido
    const newBalance = balance - amount;
    result.innerText = `Withdrawal approved. New balance: $${newBalance.toFixed(2)}`;
    result.style.color = "green";
}