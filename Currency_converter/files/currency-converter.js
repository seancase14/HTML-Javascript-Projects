window.onload = function() {
    populateForm();
}
// Function to populate from
function populateForm() {
    console.log("Attempting to populate form");

    const toSelect = document.getElementById("toCurrency");
    const fromSelect = document.getElementById('fromCurrency');

    // Connect to API
    fetch('https://api.frankfurter.dev/v2/currencies')
        .then((res) => res.json())
        .then((resultjson) => {
            console.log(resultjson[0])

            // Loop through each elemeent and add countries to the select variables on the form
            resultjson.forEach((element) => {
                console.log(`Code: ${element.iso_code}, Country: ${element.name}`);

                // Add countries to from currency select variable
                const fromOption = document.createElement(`option`);
                fromOption.value = element.iso_code;
                fromOption.textContent = element.name;
                fromSelect.appendChild(fromOption);

                // Add countries to to currency select variable
                const toOption = document.createElement('option');
                toOption.value=element.iso_code;
                toOption.textContent = element.name;
                toSelect.appendChild(toOption);
            });
        });
}

// Funciton to calculate the conversion between two currencies
function calculateConversion() {
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;
    const amount = document.getElementById('numToConvert').value;

    console.log(`fromCurrency: ${fromCurrency} toCurrency: ${toCurrency} amount: ${amount}`);

    // Checks if two countries are the same, throws alert if so
    if (fromCurrency == toCurrency) {
        alert('You cannot convert to and from the same currency.');
        return;
    }

    // Access API
    fetch(`https://api.frankfurter.dev/v2/rates?base=${fromCurrency}&quotes=${toCurrency}`)
        .then((res) => res.json())
        .then((data) => {
            console.log(JSON.stringify(data));
            const converted = (amount * data[0].rate).toFixed(2); // Convert currencies
            document.getElementById('result').innerHTML = `${amount} ${fromCurrency} is equal to ${converted} ${toCurrency}`; // Display currencies 
        });
}