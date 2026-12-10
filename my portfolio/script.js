/* =========================
   1. Display Current Year
========================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* =========================
   2. Check Navigation Links
========================= */

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (!targetSection) {
            event.preventDefault();
            console.warn("Portfolio section not found:", targetId);
        }
    });
});

/* =========================
   3. Report Missing Sections
========================= */

const requiredSections = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "certifications",
    "contact"
];

requiredSections.forEach(function (sectionId) {
    const section = document.getElementById(sectionId);

    if (!section) {
        console.warn("Missing portfolio section:", sectionId);
    }
});

console.log("Portfolio JavaScript loaded successfully.");