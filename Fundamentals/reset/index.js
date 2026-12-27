const Add = document.getElementById("add");
const reset = document.getElementById("reset");
const showNumber = document.getElementById("showNum");


let count = 0;

Add.addEventListener("click", () => {
    count = count + 1;
    showNumber.textContent = count;


});

reset.addEventListener("click", () =>
{
   count = 0;
   showNumber.textContent = count;
});