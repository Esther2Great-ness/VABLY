document.addEventListener("DOMContentLoaded", function () {

    const form =
        document.getElementById("enrollmentForm");

    const message =
        document.getElementById("application-message");


    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();


            const nameField = document.getElementById("studentName");
            const emailField = document.getElementById("studentEmail");
            const phoneField = document.getElementById("studentPhone");
            const countryField = document.getElementById("country");
            const reasonField = document.getElementById("reason");
            const agreementField = document.getElementById("agreement");

            if (!nameField || !emailField || !phoneField || !countryField || !reasonField || !agreementField) {
                return;
            }

            const name = nameField.value.trim();

            const email = emailField.value.trim();

            const phone = phoneField.value.trim();

            const country = countryField.value.trim();

            const reason = reasonField.value.trim();

            const agreement = agreementField.checked;


            if (
                !name ||
                !email ||
                !phone ||
                !country ||
                !reason ||
                !agreement
            ) {

                if (message) {
                    message.textContent =
                        "Please complete all fields before submitting.";
                    message.style.color = "red";
                }

                return;

            }


            if (message) {
                message.textContent =
                    "Application submitted successfully. We'll be in touch with you soon.";
                message.style.color = "#16833b";
            }


            form.reset();

        });

    }


    /* =========================
       SCROLL REVEAL
    ========================= */

    const elements =
        document.querySelectorAll(
            ".learn-card, .week"
        );


    if (elements.length === 0) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        elements.forEach(function (element) {
            element.classList.add("visible");
        });
        return;
    }

    const observer =
        new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    elements.forEach(function (element) {

        observer.observe(element);

    });

});