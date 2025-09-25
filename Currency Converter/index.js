// grab all the elements from html
const currencyFirstEl = document.getElementById("currency-first");
const worthFirstEl = document.getElementById("worth-first");
const currencySecondEl = document.getElementById("currency-second");
const worthSecondEl = document.getElementById("worth-second");
const exchangeRateEl = document.getElementById("exchange-rate");
const swapBtn = document.getElementById("swap"); // the 🔄 button

// call once on load
updateRate();

// main function to fetch rate + update values
function updateRate() {
  const baseCurrency = currencyFirstEl.value;   
  const targetCurrency = currencySecondEl.value; 

  fetch(`https://v6.exchangerate-api.com/v6/b01f25ac55c68f30b44a0dca/latest/${baseCurrency}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.result === "success") {
        const rate = data.conversion_rates[targetCurrency];
        exchangeRateEl.innerText = `1 ${baseCurrency} = ${rate} ${targetCurrency}`;
        worthSecondEl.value = (worthFirstEl.value * rate).toFixed(2);
      } else {
        alert("failed to fetch exchange rates");
      }
    })
    .catch(() => alert("error fetching data"));
}

// only swap the dropdowns, not the numbers
function swapCurrencies() {
  const tempCurrency = currencyFirstEl.value;
  currencyFirstEl.value = currencySecondEl.value;
  currencySecondEl.value = tempCurrency;

  // just recalc second field using the same first field value
  updateRate();
}

// event listeners
currencyFirstEl.addEventListener("change", updateRate);
currencySecondEl.addEventListener("change", updateRate);
worthFirstEl.addEventListener("input", updateRate);
swapBtn.addEventListener("click", swapCurrencies);
