const modeIcon = document.getElementById("mode-icon");
const html = document.documentElement;

modeIcon.addEventListener("click", () => {
    html.classList.toggle("dark");
    if (modeIcon.classList.contains("fa-moon")) {
        modeIcon.classList.remove("fa-moon");
        modeIcon.classList.add("fa-sun");
    } else {
        modeIcon.classList.remove("fa-sun");
        modeIcon.classList.add("fa-moon");
    }
});
