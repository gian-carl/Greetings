document.addEventListener('DOMContentLoaded', function() {
    const typingArea = document.getElementById('typing-area');
    const cursor = document.getElementById('cursor');
    const particlesContainer = document.getElementById('particles');
    
    const message = "happy teacher's day po!!";
    let index = 0;
    let isDeleting = false;
    let typingSpeed = 150;
    let animationId;
    
    function createParticles() {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.animationDelay = `${Math.random() * 10}s`;
            particlesContainer.appendChild(particle);
        }
    }
    
    function typeText() {
        if (!isDeleting && index <= message.length) {
            typingArea.textContent = message.substring(0, index);
            index++;
            animationId = setTimeout(typeText, typingSpeed);
        } else if (isDeleting && index >= 0) {
            typingArea.textContent = message.substring(0, index);
            index--;
            animationId = setTimeout(typeText, typingSpeed / 2);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                index = 0;
            }
            animationId = setTimeout(typeText, 1000);
        }
    }
    
    document.addEventListener('click', function() {
        clearTimeout(animationId);
        index = 0;
        isDeleting = false;
        typingArea.textContent = '';
        typeText();
    });
    
    createParticles();
    typeText();
});