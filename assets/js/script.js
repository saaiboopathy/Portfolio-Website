// Navbar Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('bg-black/80', 'backdrop-blur-md', 'py-4');
        navbar.classList.remove('py-6', 'mix-blend-difference');
    } else {
        navbar.classList.remove('bg-black/80', 'backdrop-blur-md', 'py-4');
        navbar.classList.add('py-6', 'mix-blend-difference');
    }
});

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);
const fadeUpElements = document.querySelectorAll('.gsap-fade-up');

fadeUpElements.forEach((el) => {
    gsap.to(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: "power3.out"
    });
});

// Universal Carousel Logic function
function setupCarousel(trackId, dotsClass, slideClass, autoplayTime = 0) {
    const track = document.getElementById(trackId);
    if (!track) return;
    const dots = Array.from(document.querySelectorAll(`.${dotsClass}`));
    const slides = Array.from(document.querySelectorAll(`#${trackId} .${slideClass}`));
    const count = slides.length;
    let index = 0;
    let timer = null;
    let isHovered = false; // Track hover state globally for this instance

    function setSlide(i) {
        index = (i + count) % count;
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((dot, idx) => {
            dot.setAttribute('aria-current', idx === index ? 'true' : 'false');
        });
    }

    function stopAutoplay() {
        if (timer) { 
            window.clearInterval(timer); 
            timer = null; 
        }
    }

    function startAutoplay() {
        stopAutoplay();
        // Only slide forward if autoplay is active AND user isn't hovering
        if (autoplayTime > 0 && !isHovered) {
            timer = window.setInterval(() => setSlide(index + 1), autoplayTime);
        }
    }

    dots.forEach((dot) => {
        dot.addEventListener('click', () => {
            setSlide(Number(dot.dataset.slide));
            startAutoplay(); 
        });
    });

    // Pause on hover if autoplay is set
    if (autoplayTime > 0) {
        // Targets the nearest carousel container section safely
        const container = track.closest('.relative') || track.parentElement;
        if (container) {
            container.addEventListener('mouseenter', () => {
                isHovered = true;
                stopAutoplay();
            });
            container.addEventListener('mouseleave', () => {
                isHovered = false;
                startAutoplay();
            });
        }
        startAutoplay();
    }
    setSlide(0);
}

// Initialize Carousels with safe readability delays
// Hero Carousel: 8 seconds per slide
setupCarousel('hero-track', 'hero-dot', 'hero-slide', 8000); 

// Portfolio Carousel: 7 seconds per slide (increased from 6s for better reading time)
setupCarousel('portfolio-track', 'portfolio-dot', 'portfolio-slide', 7000);

// Robust Accordion Logic
document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation(); 
        
        const wrapper = this.nextElementSibling;
        if (!wrapper || !wrapper.classList.contains('accordion-wrapper')) return;
        
        const icon = this.querySelector('.accordion-icon');
        const isOpen = wrapper.classList.contains('open');

        if (isOpen) {
            wrapper.classList.remove('open');
            if (icon) icon.style.transform = 'rotate(0deg)';
        } else {
            wrapper.classList.add('open');
            if (icon) icon.style.transform = 'rotate(180deg)';
        }
    });
});

// Touch support for horizontal stacked cards
const stackCards = document.querySelectorAll('.horizontal-stack-card');
stackCards.forEach(card => {
    card.addEventListener('touchstart', () => {
        stackCards.forEach(c => c.classList.remove('active-touch'));
        card.classList.add('active-touch');
    }, {passive: true});
});

document.addEventListener('touchstart', (e) => {
    if(!e.target.closest('.horizontal-stack-card')) {
        stackCards.forEach(c => c.classList.remove('active-touch'));
    }
}, {passive: true});

// Interactive Coach Logic
const coachNotes = [
    "Welcome. Before you explore, there's one thing you should know about him. He cares just as much about how the work gets done as the work itself.",
    "I've seen him work across marketing, sales and technology. He never seemed interested in choosing just one lane.",
    "Give him enough context... He'll usually connect dots that weren't obvious before.",
    "He's comfortable leading a project. He's just as comfortable supporting someone else's. Both matter.",
    "The work you're about to see wasn't built overnight. Neither was the thinking behind it.",
    "He asks a lot of questions. Not because he doubts people. Because he wants to understand them.",
    "He's never been interested in collecting tools. Only in knowing when each one deserves a place.",
    "Some players want the spotlight. He's usually happier making the whole team play better.",
    "He'll probably spend longer improving a process than talking about it.",
    "Every project taught him something. You'll notice he talks about the lessons almost as much as the outcomes.",
    "One thing I've always respected... He doesn't mind changing his mind when a better idea comes along.",
    "He's still learning. If that ever changes... I'll probably start worrying.",
    "The numbers are impressive. He'll probably tell you what went wrong first.",
    "You'll find campaigns, websites, content and GTM here. He simply sees them as different parts of the same game.",
    "That's enough from me. Take your time. The rest of the story is his to tell."
];

let currentNoteIndex = 0;
const coachImg = document.getElementById('coach-img');
const coachBubble = document.getElementById('coach-bubble');
const coachHoverBubble = document.getElementById('coach-hover-bubble');
const coachMessage = document.getElementById('coach-message');
const closeCoach = document.getElementById('close-coach');

// Hover Effect
coachImg.addEventListener('mouseenter', () => {
    // Only show hover bubble if main bubble is closed
    if (coachBubble.classList.contains('opacity-0')) {
        coachHoverBubble.classList.remove('opacity-0', 'pointer-events-none');
        coachHoverBubble.classList.add('opacity-100');
    }
});

coachImg.addEventListener('mouseleave', () => {
    coachHoverBubble.classList.remove('opacity-100');
    coachHoverBubble.classList.add('opacity-0', 'pointer-events-none');
});

// Click Effect
coachImg.addEventListener('click', () => {
    // Hide hover bubble immediately
    coachHoverBubble.classList.remove('opacity-100');
    coachHoverBubble.classList.add('opacity-0', 'pointer-events-none');

    // Apple-like Squish Animation
    coachImg.classList.remove('coach-click');
    void coachImg.offsetWidth; // Trigger reflow
    coachImg.classList.add('coach-click');

    // Set message and reveal bubble
    setTimeout(() => {
        coachMessage.innerText = coachNotes[currentNoteIndex];
        coachBubble.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        coachBubble.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
        
        // Advance index, loop back to 0 if at end
        currentNoteIndex = (currentNoteIndex + 1) % coachNotes.length;
    }, 150); // Reveal bubble mid-bounce
});

closeCoach.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent re-triggering img click if overlapped
    coachBubble.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
    coachBubble.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
});