
/* =================================
   ESCALATION — MAIN JAVASCRIPT
================================= */


/* NEWSROOM CATEGORY FILTERS */

document.addEventListener("DOMContentLoaded", () => {

    const filterButtons = document.querySelectorAll(".filter-button");
    const blogCards = document.querySelectorAll(".blog-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            // Update active filter
            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            // Filter articles
            blogCards.forEach(card => {

                const category = card.dataset.category;

                if (
                    selectedFilter === "all" ||
                    category === selectedFilter
                ) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }

            });

        });

    });

});
