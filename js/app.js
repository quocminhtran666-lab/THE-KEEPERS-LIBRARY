
"use strict";

/* =========================================
   THE KEEPER'S LIBRARY
   APP.JS
   VERSION 1.0
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const navLinks = document.querySelectorAll(".nav-link");

    const searchInput = document.getElementById("searchInput");
    const directoryGrid = document.getElementById("directoryGrid");
    const directoryCards = document.querySelectorAll(".directory-card");
    const noResults = document.getElementById("noResults");

    /* MOBILE SIDEBAR */

    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    /* CLOSE SIDEBAR AFTER NAVIGATION */

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            sidebar.classList.remove("open");

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });

    /* SEARCH DIRECTORY */

    searchInput.addEventListener("input", () => {

        const query = searchInput.value
            .trim()
            .toLowerCase();

        let visibleCount = 0;

        directoryCards.forEach(card => {

            const content = card.textContent.toLowerCase();

            const matched = content.includes(query);

            card.style.display = matched ? "flex" : "none";

            if (matched) {
                visibleCount++;
            }

        });

        noResults.hidden = visibleCount !== 0;

        directoryGrid.style.display =
            visibleCount === 0 ? "none" : "grid";

    });

    /* ACTIVE NAVIGATION */

    function updateNavigation() {

        const currentHash = window.location.hash || "#home";

        navLinks.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === currentHash
            );

        });

    }

    window.addEventListener("hashchange", updateNavigation);

    updateNavigation();

});
