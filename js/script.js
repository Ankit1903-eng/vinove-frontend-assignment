// =====================================================
// VALUECODERS ASSIGNMENT
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("ValueCoders website loaded successfully.");


    // Smooth scroll for internal links

    const links = document.querySelectorAll(
        'a[href^="#"]'
    );


    links.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");


            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }


            const target =
                document.querySelector(targetId);


            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });


    // Search shortcut

    const searchBox =
        document.querySelector(".search-box");


    document.addEventListener(
        "keydown",
        (event) => {

            if (
                (event.ctrlKey || event.metaKey) &&
                event.key.toLowerCase() === "k"
            ) {

                event.preventDefault();

                if (searchBox) {

                    searchBox.style.borderColor =
                        "#6399FF";

                    setTimeout(() => {

                        searchBox.style.borderColor =
                            "rgba(255,255,255,0.55)";

                    }, 500);

                }

            }

        }
    );

});