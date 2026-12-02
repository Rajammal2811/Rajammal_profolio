
document.addEventListener("DOMContentLoaded", () => {

    // 1. Welcome message
    console.log("Welcome to Rajammal's Portfolio!");

    // 2. Active navigation link
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navLinks.forEach(item => item.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // 3. Scroll reveal animation
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    // 4. Project card hover effect
    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.classList.add("card-hover");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("card-hover");
        });
    });

    // 5. Automatic copyright year
    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} Rajammal S. | Designed with passion.`;
    }

    // 6. Email button interaction
    const emailButton = document.querySelector("#contact .btn");

    if (emailButton) {
        emailButton.addEventListener("click", () => {
            console.log("Opening email application...");
        });
    }

});
