const button = document.getElementById("bg_btn");
const colors = ["#c0289f", "#df1e1e", "#fff", "#16aa36"]
let current_index = 0;
let are_you_sure_you_want_to_change_the_bg = false;
button.addEventListener("click", () => {
    if (!are_you_sure_you_want_to_change_the_bg) {
        if(!confirm("Are you really sure???")) {
            return;
        }
        are_you_sure_you_want_to_change_the_bg = true;
    }
    current_index = (current_index + 1) % colors.length;
    document.body.style.backgroundColor = colors[current_index];
});