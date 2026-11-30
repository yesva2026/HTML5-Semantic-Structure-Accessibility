
const themeButton = document.getElementById("theme-toggle");

// Load previously selected theme
const savedTheme = localStorage.getItem("portfolio-theme") || "light";

document.body.setAttribute("data-theme", savedTheme);

// Update button text
function updateThemeButton(theme) {
    if (!themeButton) return;

    themeButton.textContent =
        theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
}

updateThemeButton(savedTheme);

// Toggle between light and dark themes
if (themeButton) {
    themeButton.addEventListener("click", function () {

        const currentTheme = document.body.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        document.body.setAttribute("data-theme", newTheme);

        localStorage.setItem("portfolio-theme", newTheme);

        updateThemeButton(newTheme);
    });
}

