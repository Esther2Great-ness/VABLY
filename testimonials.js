document.addEventListener("DOMContentLoaded", function () {

    const dropdown = document.querySelector(".dropdown");
    const trigger = dropdown && dropdown.querySelector(".arrow");
    const aboutLink = dropdown && dropdown.querySelector("a");

    if (dropdown && trigger) {
        const closeDropdown = function () {
            dropdown.classList.remove("open");
            trigger.setAttribute("aria-expanded", "false");
        };

        const toggleDropdown = function (event) {
            event.stopPropagation();
            const isOpen = dropdown.classList.toggle("open");
            trigger.setAttribute("aria-expanded", String(isOpen));
        };

        trigger.setAttribute("role", "button");
        trigger.setAttribute("tabindex", "0");
        trigger.setAttribute("aria-expanded", "false");
        trigger.addEventListener("click", toggleDropdown);

        if (aboutLink) {
            aboutLink.addEventListener("click", function (event) {
                event.preventDefault();
                toggleDropdown(event);
            });
        }

        trigger.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleDropdown(event);
            }
        });

        dropdown.querySelectorAll(".dropdown-content a").forEach(function (link) {
            link.addEventListener("click", closeDropdown);
        });

        document.addEventListener("pointerdown", function (event) {
            if (!dropdown.contains(event.target)) closeDropdown();
        }, true);

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeDropdown();
        });
    }

    /* =====================================
       TESTIMONIAL CARD SCROLL ANIMATION
    ===================================== */

    const cards =
        document.querySelectorAll(".testimonial-card");


    if (cards.length === 0) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        cards.forEach(function (card) {
            card.classList.add("show");
        });
    } else {
        const cardObserver =
            new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
            );

        cards.forEach(function (card) {

            cardObserver.observe(card);

        });
    }


    /* =====================================
       FEATURED TESTIMONIAL ANIMATION
    ===================================== */

    const featured =
        document.querySelector(".featured-testimonial");


    if (featured) {

        if (!("IntersectionObserver" in window)) {
            featured.classList.add("show");
        } else {
            const featuredObserver =
                new IntersectionObserver(
                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            featured.classList.add("show");

                            observer.unobserve(featured);

                        }

                    });

                },
                {
                    threshold: 0.2
                }
                );


            featuredObserver.observe(featured);
        }

    }

});