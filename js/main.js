// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
}

// Close menu when clicking a link
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        if (hamburger) {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }
    });
});

// Add active class to current page in navigation
const currentLocation = location.href;
const menuItems = document.querySelectorAll('.nav-menu a');
menuItems.forEach(item => {
    if (item.href === currentLocation) {
        item.classList.add('active');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Console message
console.log("🎓 Science Vision Academy website loaded successfully!");
console.log("📍 Offline Classes at: Backside Holy Cross School, Gandhinagar Ambikapur");
console.log("📞 Contact: 9669608490 | 9399248499");