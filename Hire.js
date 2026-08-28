    /* =====================================
       DROPDOWN MENU
    ===================================== */

document.addEventListener("DOMContentLoaded", function () {
    const arrow = document.querySelector(".dropdown .arrow");
    const dropdown = document.querySelector(".dropdown");

    if (arrow && dropdown) {

        arrow.addEventListener("click", function (event) {

            event.stopPropagation();

            dropdown.classList.toggle("open");

        });

        document.addEventListener("click", function () {

            dropdown.classList.remove("open");

        });

    }
});
