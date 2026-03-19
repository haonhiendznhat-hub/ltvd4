const display = document.getElementById("display");

function input(val) {
    if (display.innerText === "0" && val !== ".") display.innerText = "";
    if (display.innerText === "Lỗi") display.innerText = "";
    display.innerText += val;
}

function clearDisplay() {
    display.innerText = "0";
}

function deleteDigit() {
    display.innerText = display.innerText.slice(0, -1) || "0";
}

function calculate() {
    try {
        let expr = display.innerText
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-");

        let result = eval(expr);

        if (!isFinite(result)) throw "Error";

        display.innerText = parseFloat(result.toFixed(8));
    } catch {
        display.innerText = "Lỗi";
        setTimeout(() => { if (display.innerText === "Lỗi") clearDisplay(); }, 1200);
    }
}

document.querySelector(".equal").onclick = () => calculate();

document.querySelector(".calculator").onsubmit = (e) => {
    e.preventDefault();
    calculate();
};

document.addEventListener("keydown", e => {
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") deleteDigit();
    if (e.key === "Escape") clearDisplay();

    if ("0123456789.+-*/".includes(e.key)) {
        let val = e.key === "*" ? "×" : e.key === "/" ? "÷" : e.key;
        input(val);
    }
});