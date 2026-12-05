
const form = document.querySelector("#reservationForm");
const message = document.querySelector("#reservationMessage");
const dateInput = document.querySelector("#bookingDate");

// Запрещаем выбирать прошедшие даты
const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;

// Обрабатываем бронирование
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#guestName").value.trim();
    const date = dateInput.value;
    const time = document.querySelector("#bookingTime").value;
    const guests = document.querySelector("#guestCount").value;

    if (!name || !date || !time || !guests) {
        message.textContent = "Пожалуйста, заполни все поля.";
        return;
    }

    const formattedDate = date.split("-").reverse().join(".");

    message.textContent =
        `Спасибо, ${name}! Демонстрационная бронь: ` +
        `${formattedDate}, ${time}, гостей: ${guests}.`;

    form.reset();
});
