function checkNumber() {
    const num = parseInt(document.getElementById("number").value);
    let result = "";

    if (isNaN(num)) {
        document.getElementById("result").innerText = "Please enter a number";
        return;
    }

    result += num % 2 === 0 ? "Even Number" : "Odd Number";

    if (num <= 1) {
        result += " and Not Prime";
    } else {
        let prime = true;
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                prime = false;
                break;
            }
        }
        result += prime ? " and Prime" : " and Not Prime";
    }

    document.getElementById("result").innerText = result;
}
