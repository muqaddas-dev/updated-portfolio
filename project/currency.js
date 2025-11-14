const amount = document.getElementById('amount');
const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const result = document.getElementById('result');

const currencyList = ["USD", "EUR", "GBP", "PKR", "INR", "JPY", "AUD", "CAD", "CHF", "CNY"];

// Approximate offline rates (relative to USD)
const rates = {
  USD: { USD: 1, EUR: 0.92, GBP: 0.78, PKR: 280, INR: 83, JPY: 150, AUD: 1.55, CAD: 1.38, CHF: 0.88, CNY: 7.25 },
  EUR: { USD: 1.09, EUR: 1, GBP: 0.85, PKR: 304, INR: 90, JPY: 164, AUD: 1.68, CAD: 1.50, CHF: 0.96, CNY: 7.85 },
  GBP: { USD: 1.28, EUR: 1.17, GBP: 1, PKR: 360, INR: 106, JPY: 190, AUD: 1.97, CAD: 1.76, CHF: 1.12, CNY: 9.0 },
  PKR: { USD: 0.0036, EUR: 0.0033, GBP: 0.0028, PKR: 1, INR: 0.29, JPY: 0.52, AUD: 0.0055, CAD: 0.0049, CHF: 0.0031, CNY: 0.032 },
  INR: { USD: 0.012, EUR: 0.011, GBP: 0.0094, PKR: 3.4, INR: 1, JPY: 1.78, AUD: 0.018, CAD: 0.016, CHF: 0.010, CNY: 0.095 },
  JPY: { USD: 0.0067, EUR: 0.0061, GBP: 0.0053, PKR: 1.92, INR: 0.56, JPY: 1, AUD: 0.010, CAD: 0.009, CHF: 0.0059, CNY: 0.052 },
  AUD: { USD: 0.65, EUR: 0.59, GBP: 0.51, PKR: 180, INR: 55, JPY: 99, AUD: 1, CAD: 0.89, CHF: 0.57, CNY: 4.6 },
  CAD: { USD: 0.72, EUR: 0.66, GBP: 0.57, PKR: 200, INR: 63, JPY: 110, AUD: 1.12, CAD: 1, CHF: 0.63, CNY: 5.1 },
  CHF: { USD: 1.14, EUR: 1.04, GBP: 0.89, PKR: 323, INR: 96, JPY: 168, AUD: 1.75, CAD: 1.58, CHF: 1, CNY: 8.1 },
  CNY: { USD: 0.14, EUR: 0.13, GBP: 0.11, PKR: 31, INR: 10.5, JPY: 19.2, AUD: 0.22, CAD: 0.20, CHF: 0.12, CNY: 1 },
};

// Populate selects
currencyList.forEach(cur => {
  const option1 = document.createElement('option');
  option1.value = cur;
  option1.textContent = cur;
  fromCurrency.appendChild(option1);

  const option2 = document.createElement('option');
  option2.value = cur;
  option2.textContent = cur;
  toCurrency.appendChild(option2);
});

fromCurrency.value = "USD";
toCurrency.value = "PKR";

function convertOffline() {
  const amt = parseFloat(amount.value);
  if (!amt) {
    result.textContent = 'Enter a valid amount';
    return;
  }

  const from = fromCurrency.value;
  const to = toCurrency.value;
  const rate = rates[from][to];
  const converted = (amt * rate).toFixed(2);

  result.textContent = `${amt} ${from} = ${converted} ${to}`;
}

amount.addEventListener('input', convertOffline);
fromCurrency.addEventListener('change', convertOffline);
toCurrency.addEventListener('change', convertOffline);
