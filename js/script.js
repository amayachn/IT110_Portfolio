
// ==============================
// PORTFOLIO SECTION NAVIGATION
// ==============================

const navigationLinks = document.querySelectorAll(".nav-links a");
const pageSections = document.querySelectorAll(".page-section");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Show the selected section
function showSection(sectionId) {
    const targetSection = document.getElementById(sectionId);

    // Check if the section exists
    if (!targetSection || !targetSection.classList.contains("page-section")) {
        return;
    }

    // Hide all sections
    pageSections.forEach(section => {
        section.classList.remove("active-section");
    });

    // Display selected section
    targetSection.classList.add("active-section");

    // Update active navigation link
    navigationLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${sectionId}`
        );
    });

    // Close mobile menu
    if (navLinks) {
        navLinks.classList.remove("show");
    }

    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
    }

    // Return to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Handle all links pointing to portfolio sections
document.addEventListener("click", function(event) {
    const link = event.target.closest('a[href^="#"]');

    if (!link) {
        return;
    }

    const sectionId = link.getAttribute("href").substring(1);
    const targetSection = document.getElementById(sectionId);

    if (targetSection && targetSection.classList.contains("page-section")) {
        event.preventDefault();

        showSection(sectionId);

        history.pushState(null, "", `#${sectionId}`);
    }
});

// Mobile navigation toggle
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function() {
        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// Browser back and forward buttons
window.addEventListener("popstate", function() {
    const sectionId = window.location.hash.substring(1) || "home";

    showSection(sectionId);
});

// Display the correct section when the website loads
const initialSection = window.location.hash.substring(1) || "home";

showSection(initialSection);
