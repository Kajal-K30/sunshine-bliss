document.addEventListener("DOMContentLoaded", function () {
    const offerBlocks = document.querySelectorAll(".bogo-offer-block");

    offerBlocks.forEach(block => {
        const title = block.querySelector(".offer-block-title");

        title.addEventListener("click", () => {
            const isActive = block.classList.contains("active");

            // Close all blocks first
            offerBlocks.forEach(b => {
                b.classList.remove("active");
            });

            // If the clicked one was not active, open it
            if (!isActive) {
                block.classList.add("active");
                const details = block.querySelector(".offer-block-detalis");
            }
        });
    });
});