const navbar = document.getElementById('navbar');
const logo = document.querySelector('.logo');
const links = document.querySelectorAll('.menu li a');
const sections = document.querySelectorAll('section');

// Function to get current section
function getCurrentSection() {
    let index = sections.length;

    while(--index && window.scrollY + 150 < sections[index].offsetTop) {}
    return sections[index];
}

// Change navbar color and active link on scroll
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if(scrollY > 50){
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    const current = getCurrentSection();
    const color = current ? current.datasetColor || current.querySelector('h1, h2')?.style.color || '#ff4c60' : '#ff4c60';

    // Update logo glow
    logo.style.textShadow = 0 0 15px ${color}, 0 0 30px ${color};
    // Update menu active link and colors
    links.forEach(link => {
        if(link.getAttribute('href').substring(1) === current.id){
            link.classList.add('active');
            link.style.color = color;
        } else {
            link.classList.remove('active');
            link.style.color = '#fff';
        }
    });

    // Optional: change navbar background based on scroll
    navbar.style.background = rgba(20, 20, 20, ${Math.min(scrollY/400, 0.9)});
});

// Smooth scroll behavior when clicking menu
links.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({behavior: 'smooth'});
    });
});