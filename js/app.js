"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      sidebar?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  const searchInput = document.getElementById("searchInput");
  const directoryGrid = document.getElementById("directoryGrid");
  const noResults = document.getElementById("noResults");

  if (searchInput && directoryGrid) {
    const cards = [...directoryGrid.querySelectorAll(".directory-card")];
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const match = card.textContent.toLowerCase().includes(query);
        card.hidden = !match;
        if (match) visible++;
      });
      if (noResults) noResults.hidden = visible !== 0;
      directoryGrid.hidden = visible === 0;
    });
  }

  const currentPage = location.pathname.split("/").pop() || "index.html";
  navLinks.forEach(link => {
    const href = link.getAttribute("href") || "";
    const target = href.split("/").pop().split("#")[0];
    if (target && target === currentPage && !href.includes("#")) {
      navLinks.forEach(item => item.classList.remove("active"));
      link.classList.add("active");
    }
  });
});