document.addEventListener("DOMContentLoaded", function () {




    /* =====================================
       TESTIMONIAL CARD SCROLL ANIMATION
    ===================================== */

    const cards = document.querySelectorAll(".testimonial-card");

    if (cards.length === 0) {
        return;
    }

    if (!("IntersectionObserver" in window)) {

        cards.forEach(function (card) {
            card.classList.add("show");
        });

    } else {

        const cardObserver = new IntersectionObserver(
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

    const featured = document.querySelector(".featured-testimonial");

    if (featured) {

        if (!("IntersectionObserver" in window)) {

            featured.classList.add("show");

        } else {

            const featuredObserver = new IntersectionObserver(
                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("show");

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