
const rates = {
    USD: 1,
    PKR: 278,
    EUR: 0.92,
    GBP: 0.78,
    INR: 83
};

function convert() {
    const amount = document.getElementById("amount").value;
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;

    if (amount === "") {
        document.getElementById("result").innerText = "Enter amount!";
        return;
    }

    const result = (amount / rates[from]) * rates[to];
    document.getElementById("result").innerText =
        `${amount} ${from} = ${result.toFixed(2)} ${to}`;
}
