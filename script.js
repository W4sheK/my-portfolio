const button = document.getElementById("bg_btn");
const colors = ["#c0289f", "#df1e1e", "#fff", "#16aa36"]
let current_index = 0;
button.addEventListener("click", () => {
    current_index = (current_index + 1) % colors.length;
    document.body.style.backgroundColor = colors[current_index];
})