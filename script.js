const touchMeHarder = document.getElementById('touchMeHarder');
const headerOne = document.getElementById('headerOne');
const headerChange = document.getElementById('changeTitleText')
const changeColorBtn = document.getElementById("changeColorBtn");
    changeColorBtn.addEventListener("click", function() {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    document.body.style.backgroundColor = randomColor;
});
changeTitleText.addEventListener("click", function(){
    headerOne.textContent = "Уже не одинаково!"
});
touchMeHarder.onclick = function() 
{
    alert("Кнопка была нажата.")
};

let count = 0;
const counterDisplay = document.getElementById("counterDisplay");
const incrementBtn = document.getElementById("incrementBtn");
const resetBtn = document.getElementById("resetBtn");

function updateCounter() {
    counterDisplay.textContent = count;
}

incrementBtn.addEventListener("click", function() {
    count++;
    updateCounter();
});

resetBtn.addEventListener("click", function() {
    count = 0;
    updateCounter();
});

const myForm = document.getElementById("myForm");
const userInput = document.getElementById("userInput");

myForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const inputValue = userInput.value;
    console.log("Введённый текст:", inputValue);
    console.log("Форма отправлена без перезагрузки страницы");
});