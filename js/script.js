
// PROJECT FILTERING AND SEARCH

const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-item");
const projectSearch = document.getElementById("projectSearch");

let activeFilter = "all";
let searchTerm = "";

// Check whether each project matches the selected filters
function filterProjects() {

    projects.forEach(project => {

        const categories = project.getAttribute("data-category");
        const searchData = project.getAttribute("data-search");

        const matchesCategory =
            activeFilter === "all" ||
            categories.split(" ").includes(activeFilter);

        const matchesSearch =
            searchData.toLowerCase().includes(searchTerm);

        if (matchesCategory && matchesSearch) {
            project.classList.remove("d-none");
        } else {
            project.classList.add("d-none");
        }

    });

}

// Category filter buttons
filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        activeFilter = this.getAttribute("data-filter");

        filterButtons.forEach(btn => {
            btn.classList.remove("btn-primary", "active");
            btn.classList.add("btn-outline-light");
        });

        this.classList.remove("btn-outline-light");
        this.classList.add("btn-primary", "active");

        filterProjects();

    });

});

// Live search input
projectSearch.addEventListener("input", function () {

    searchTerm = this.value.trim().toLowerCase();

    filterProjects();

});
