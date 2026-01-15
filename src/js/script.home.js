document.addEventListener("DOMContentLoaded", () => {
    const text = "Ubaii";
    const typingSpeed = 120;
    const deletingSpeed = 80;
    const delayAfterTyping = 1200;

    let index = 0;
    let isDeleting = false;

    function typeLoop() {
        const element = document.getElementById("typing-name");

        if (!isDeleting) {
            // NGETIK
            element.textContent = text.substring(0, index + 1);
            index++;

            if (index === text.length) {
                setTimeout(() => isDeleting = true, delayAfterTyping);
            }
        } else {
            // NGAPUS
            element.textContent = text.substring(0, index - 1);
            index--;

            if (index === 0) {
                isDeleting = false;
            }
        }

        setTimeout(typeLoop, isDeleting ? deletingSpeed : typingSpeed);
    }

    typeLoop();
});