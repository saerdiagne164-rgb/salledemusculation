
/* =========================================
   PORTFOLIO SAER DIAGNE
   JAVASCRIPT GLOBAL
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. MENU RESPONSIVE
    ===================================== */

    const header = document.querySelector(".header");
    const navbar = document.querySelector(".navbar");

    if (header && navbar) {

        // Création du bouton hamburger
        const menuButton = document.createElement("button");

        menuButton.type = "button";
        menuButton.className = "menu-toggle";
        menuButton.innerHTML = "☰";
        menuButton.setAttribute("aria-label", "Ouvrir le menu");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-controls", "main-navigation");

        navbar.id = "main-navigation";

        // Ajouter le bouton dans le header
        header.insertBefore(menuButton, navbar);

        // Ouvrir et fermer le menu
        menuButton.addEventListener("click", function () {

            const menuIsOpen = navbar.classList.toggle("is-open");

            menuButton.innerHTML = menuIsOpen ? "×" : "☰";

            menuButton.setAttribute(
                "aria-expanded",
                String(menuIsOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                menuIsOpen ? "Fermer le menu" : "Ouvrir le menu"
            );

        });

        // Fermer le menu après un clic sur un lien
        const navigationLinks = navbar.querySelectorAll("a");

        navigationLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("is-open");

                menuButton.innerHTML = "☰";

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Ouvrir le menu");

            });

        });

        // Fermer le menu avec la touche Echap
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navbar.classList.remove("is-open");

                menuButton.innerHTML = "☰";

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Ouvrir le menu");

            }

        });

    }


    /* =====================================
       2. ANIMATION AU DEFILEMENT
    ===================================== */

    const elementsToAnimate = document.querySelectorAll(
        ".project-card, .skill-card, .journey-card, " +
        ".objective-item, .about-main-content, " +
        ".portfolio-content, .portfolio-image, " +
        ".contact-info-box, .contact-form-box, " +
        ".portfolio-intro"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, currentObserver) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        elementsToAnimate.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    /* =====================================
       3. ANNEE AUTOMATIQUE DU FOOTER
    ===================================== */

    const yearElements = document.querySelectorAll(".current-year");

    const currentYear = new Date().getFullYear();

    yearElements.forEach(function (element) {

        element.textContent = currentYear;

    });


    /* =====================================
       4. FORMULAIRE DE CONTACT
    ===================================== */

    const contactForm = document.getElementById("contactForm");

    const formFeedback = document.getElementById("formFeedback");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            // Empêcher le rechargement de la page
            event.preventDefault();

            // Vérifier les champs obligatoires
            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }

            // Récupérer les informations
            const nom = document.getElementById("nom").value.trim();

            const email = document.getElementById("email").value.trim();

            const sujet = document.getElementById("sujet").value.trim();

            const message = document.getElementById("message").value.trim();

            // Vérification supplémentaire
            if (!nom || !email || !sujet || !message) {

                if (formFeedback) {
                    formFeedback.textContent =
                        "Veuillez remplir tous les champs obligatoires.";
                }

                return;

            }

            // Afficher une confirmation de validation locale
            if (formFeedback) {

                formFeedback.textContent =
                    "Merci " + nom +
                    " ! Votre formulaire est correctement rempli. " +
                    "Pour transmettre réellement votre message, " +
                    "un service d'envoi doit encore être configuré.";

            }

            // Les données ne sont pas envoyées à un serveur.
            console.log("Formulaire validé :");
            console.log("Nom :", nom);
            console.log("E-mail :", email);
            console.log("Sujet :", sujet);
            console.log("Message :", message);

        });

    }


    /* =====================================
       5. ANNEE ET LIENS DE NAVIGATION
    ===================================== */

    console.log("Portfolio Saer Diagne chargé avec succès.");

});
