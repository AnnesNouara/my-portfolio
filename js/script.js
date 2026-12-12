
// Project filtering

// Get all filter buttons and project cards
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-item");

// Add a click event to each filter button
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Get the selected category
        const selectedFilter = this.getAttribute("data-filter");

        // Check every project
        projects.forEach(project => {

            // Get the categories assigned to the project
            const categories = project.getAttribute("data-category");

            // Show all projects or only matching categories
            if (selectedFilter === "all" ||
                categories.split(" ").includes(selectedFilter)) {

                project.classList.remove("d-none");

            } else {

                project.classList.add("d-none");

            }
        });

        // Update the active filter button
        filterButtons.forEach(btn => {
            btn.classList.remove("btn-primary", "active");
            btn.classList.add("btn-outline-light");
        });

        this.classList.remove("btn-outline-light");
        this.classList.add("btn-primary", "active");

    });

});
