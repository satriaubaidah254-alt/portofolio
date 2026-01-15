document.addEventListener("DOMContentLoaded", () => {
    const text = `Let me introduce myself. My name is Satria Ubaidah, usually called Satria or Ubai.
I am currently studying Informatics in Yogyakarta.

I was born in Palopo on October 9, 2004, and am currently 21 years old. During my studies, I actively studied various fields related to information technology, particularly in developing logical thinking, programming, and problem-solving skills.

Besides focusing on academics, I also enjoy playing music. This hobby helps me channel my creativity, cultivate discipline, and maintain a balance between academics and self-development. I believe that the combination of knowledge in technology and creativity can provide added value in developing my personal and professional skills.`;

    const typingSpeed = 50;
    const deletingSpeed = 80;
    const delayAfterTyping = 1200;

    let index = 0;
    let isDeleting = false;

    function typeLoop() {
        const element = document.getElementById("typing-name");

        if (!isDeleting) {
            element.textContent = text.substring(0, index + 1);
            index++;

            if (index === text.length) {
                setTimeout(() => isDeleting = true, delayAfterTyping);
            }
        } else {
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
