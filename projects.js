const projectTabs = document.querySelectorAll(".project-tab");
const projectPanels = document.querySelectorAll(".project-panel");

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
