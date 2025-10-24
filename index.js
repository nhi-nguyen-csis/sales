// 1. Grab the history paragraph and store it in a variable called historyEl
let salesCountEl = document.getElementById("sales-count");
let historyEl = document.getElementById("history");
let count = 0;

function addSale() {
    count += 1;
    salesCountEl.innerText = count;
}

function recordSales() {
    // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
    // 3. Render the variable in the historyEl using innerText
    // NB: Make sure to not delete the existing content of the paragraph

    let separator = historyEl.textContent === "Sales history: " ? "" : " - ";
    let countStr = separator + count;

    historyEl.textContent += countStr;
    count = 0;
    salesCountEl.innerText = 0;
}
