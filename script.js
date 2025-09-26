async function convertCurrency() {
      let amount = document.getElementById("amount").value;
      let currencyEl = document.querySelector('input[name="currency"]:checked');

      if (!amount || !currencyEl) {
        document.getElementById("result").innerText = "Please enter amount & select a currency.";
        return;
      }
      let from = currencyEl.value;

      const url = `https://api.exchangerate.host/latest?base=${from}&symbols=INR`;

      try {
        const resp = await fetch(url);
        if (!resp.ok) {
          throw new Error(`HTTP error! status: ${resp.status}`);
        }
        const data = await resp.json();
        console.log("API response:", data);  // debugging line
        if (!data.rates || data.rates.INR === undefined) {
          throw new Error("No INR rate in response");
        }
        let rate = data.rates.INR;
        let converted = (amount * rate).toFixed(2);
        document.getElementById("result").innerText = `${amount} ${from} = ₹${converted}`;
      } catch (err) {
        console.error("Fetch error:", err);
        document.getElementById("result").innerText = "Error fetching rates! Using fallback.";
        const fallbackRates = {
          SGD: 60.0,  // e.g. 1 SGD = 60 INR (example)
          MYR: 18.0,
          THB: 2.4
        };
        let fallbackRate = fallbackRates[from];
        if (fallbackRate) {
          let fallbackConverted = (amount * fallbackRate).toFixed(2);
          document.getElementById("result").innerText = `${amount} ${from} ≈ ₹${fallbackConverted}`;
        }
      }
    }