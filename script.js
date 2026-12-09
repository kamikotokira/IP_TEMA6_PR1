const MIN_TEMP = -5;
const MAX_TEMP = 45;

let temp = 20;
let isProtectionEnabled = true;

const temperature = document.getElementById("temperature");
const circle = document.getElementById("circle");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const protection = document.getElementById("protection");
const notification = document.getElementById("notification");

// Определение цвета температуры
function getTemperatureColor(temp) {
    if (temp < 0) return "#2878d0";
    if (temp < 15) return "#55c8e8";
    if (temp <= 25) return "#36b86b";
    if (temp <= 35) return "#f39c35";
    return "#e53935";
}

// Обновление интерфейса
function updateDisplay() {
    temperature.textContent = temp + "°C";

    circle.style.background = getTemperatureColor(temp);

    const isOverheat = temp >= MAX_TEMP && isProtectionEnabled;
    const isFreeze = temp <= MIN_TEMP && isProtectionEnabled;

    plus.disabled = isOverheat;
    minus.disabled = isFreeze;

    notification.className = "notification";

    if (isOverheat) {
        notification.textContent =
            "Сработала защита от перегрева";
        notification.classList.add("overheat");
    } else if (isFreeze) {
        notification.textContent =
            "Сработала защита от переохлаждения";
        notification.classList.add("freeze");
    } else {
        notification.textContent = "";
    }
}

// Увеличение температуры
plus.addEventListener("click", () => {
    temp++;
    updateDisplay();
});

// Уменьшение температуры
minus.addEventListener("click", () => {
    temp--;
    updateDisplay();
});

// Включение и отключение защиты
protection.addEventListener("change", () => {
    isProtectionEnabled = protection.checked;
    updateDisplay();
});

// Первый запуск
updateDisplay();