const projectTabs = document.querySelectorAll(".project-tab");
const projectPanels = document.querySelectorAll(".project-panel");
const themeToggle = document.querySelector(".theme-toggle");

function updateThemeButton(theme) {
    if (!themeToggle) {
        return;
    }

    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeToggle.querySelector(".theme-toggle-label").textContent =
        isDark ? "Light mode" : "Dark mode";
    themeToggle.querySelector("[aria-hidden]").textContent = isDark ? "☀" : "☾";
}

const initialTheme = document.documentElement.dataset.theme || "light";
updateThemeButton(initialTheme);

themeToggle?.addEventListener("click", () => {
    const nextTheme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    updateThemeButton(nextTheme);

    try {
        localStorage.setItem("ashu-theme", nextTheme);
    } catch {
        // Theme switching still works when storage is unavailable.
    }
});

document.addEventListener("copy", (event) => {
    event.preventDefault();
});

document.addEventListener("contextmenu", (event) => {
    if (event.target instanceof HTMLImageElement) {
        event.preventDefault();
    }
});

projectTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const selectedProject = tab.dataset.project;

        projectTabs.forEach((projectTab) => {
            projectTab.setAttribute(
                "aria-pressed",
                String(projectTab === tab)
            );
        });

        projectPanels.forEach((panel) => {
            panel.hidden = panel.dataset.projectPanel !== selectedProject;
        });
    });
});
