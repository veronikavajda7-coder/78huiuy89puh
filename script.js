document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navigation = document.getElementById('navigation');
    const scrollTop = document.getElementById('scrollTop');
    const navigationLinks = document.querySelectorAll('.navigation a');
    const revealElements = document.querySelectorAll(
        '.intro-grid, .facts-grid, .presidency-header, .presidency-image, .timeline-item, .politics-header, .politics-card, .legacy-content, .conclusion-content'
    );
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500);
    });
    window.addEventListener('scroll', () => {
        const currentPosition = window.scrollY;
        if (currentPosition > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        if (currentPosition > 400) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    });
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navigation.classList.toggle('open');
        document.body.style.overflow = navigation.classList.contains('open') ? 'hidden' : '';
    });
    navigationLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navigation.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
    scrollTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    const observer = new IntersectionObserver((entries, observerInstance) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observerInstance.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });
    revealElements.forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });
});