const converterForm = document.getElementById("converter-form");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const amountInput = document.getElementById("amount");
const resultDiv = document.getElementById("result");

window.addEventListener("load", fetchCurrencies); 
converterForm.addEventListener("submit", convertCurrency);

async function fetchCurrencies() {
        const res = await  fetch("https://api.exchangerate-api.com/v4/latest/USD")
        const data = await res.json();
        console.log(data);
        const currencyOptions = Object.keys(data.rates);
        console.log(currencyOptions);

        currencyOptions.forEach(currency => {
            const option1 = document.createElement("option");
            option1.value = currency;
            option1.textContent = currency;
            fromCurrency.appendChild(option1);

            const option2 = document.createElement("option");
            option2.value = currency;
            option2.textContent = currency;
            toCurrency.appendChild(option2);
        });
}
function convertCurrency(e) {
    e.preventDefault();
    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
        resultDiv.textContent = "Please enter a valid amount.";
        return;
    }

    fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
        .then(res => res.json())
        .then(data => {
            const rate = data.rates[to];
            if (rate) {
                const convertedAmount = (amount * rate).toFixed(2);
                resultDiv.textContent = `${amount} ${from} = ${convertedAmount} ${to}`;
            } else {
                resultDiv.textContent = "Conversion rate not available.";
            }
        })
        .catch(() => {
            resultDiv.textContent = "Error fetching conversion rate.";
        });
}