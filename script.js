// Scroll animation for sections
const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + window.innerHeight - 100;
    sections.forEach(section => {
        if(scrollPos > section.offsetTop){
            section.style.opacity = 1;
            section.style.transform = 'translateY(0)';
        } else {
            section.style.opacity = 0;
            section.style.transform = 'translateY(50px)';
        }
    });
});

// Initialize opacity for animation
sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.8s ease-in-out';
});