let amountQuantity;

if (localStorage.getItem("amount")) {
    amountQuantity = Number(localStorage.getItem("amount"));
} else {
    amountQuantity = 100;
    localStorage.setItem("amount", amountQuantity);
}

function updateBalanceDisplay() {
    let currency_1 = Number(document.getElementById("currency-my-amount").value);
    let currentAmount = Number(localStorage.getItem("amount"));

    if (currency_1 == 0) {
        document.getElementById("AMOUNT").innerHTML = (currentAmount * 1.7).toFixed(2) + "₼";
    }
    if(currency_1 == 1){
        document.getElementById("AMOUNT").innerHTML = (currentAmount * 1).toFixed(2) + "$";
    }
    if(currency_1 == 2){
        document.getElementById("AMOUNT").innerHTML = (currentAmount / 1.2).toFixed(2) + "€";
    }
}

updateBalanceDisplay();

document.getElementById("currency-my-amount").addEventListener("change", updateBalanceDisplay);

const launchCommand = () => {
    var cmdNumber = Number(document.getElementById("command").value);
    var amount = Number(document.getElementById("amount-quantity").value);
    var currency = Number(document.getElementById("select").value);

    switch (cmdNumber) {
        case 1: {
            let rates = [1 / 1.7, 1, 1.2]; 
            let new_amount = amount * rates[currency];
            amountQuantity += new_amount;

            localStorage.setItem("amount", amountQuantity);

            updateBalanceDisplay();
            break;
        }

        case 2:
            let rates = [1 / 1.7, 1, 1.2]; 
            let new_amount = amount * rates[currency];
            if(amountQuantity > 0){
                amountQuantity -= new_amount;
            }else{
                amountQuantity = 0
                alert("ERROR!!")

                updateBalanceDisplay();
            }
            localStorage.setItem("amount", amountQuantity);

            updateBalanceDisplay();
            break;

        case 3:
            break;

        case 4:
            break;

        case 5:
            break;

        default:
            alert("Max Command Quantity is 5!!");
    }
}
