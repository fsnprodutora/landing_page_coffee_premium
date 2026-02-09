document.addEventListener('DOMContentLoaded', () => {
    // --- Hero Scroll Animation ---
    const canvas = document.getElementById('hero-canvas');
    const context = canvas.getContext('2d');
    const container = document.querySelector('.scroll-sequence-container');
    const stickySection = document.querySelector('.hero-sticky');

    // Config
    const frameCount = 20; // Total number of frames in images/
    const currentFrame = index => `images/ezgif-frame-${index.toString().padStart(3, '0')}.png`;

    const images = [];
    const coffee = {
        frame: 0
    };

    // Set canvas dimensions
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        render(); // Re-render current frame on resize
    }

    window.addEventListener('resize', setCanvasSize);

    // Preload images
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);
        if (i === 1) {
            img.onload = () => {
                setCanvasSize();
                render();
            }
        }
    }

    // Render function
    function render() {
        // Ensure index is within bounds [0, frameCount-1]
        let frameIndex = Math.min(frameCount - 1, Math.max(0, Math.floor(coffee.frame)));
        const img = images[frameIndex];

        if (!img) return;

        // "Cover" logic for canvas
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);

        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, img.width, img.height,
            centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
    }

    // Scroll Handler
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const containerTop = container.offsetTop;
        const containerHeight = container.offsetHeight;
        const windowHeight = window.innerHeight;

        // Calculate scroll progress within the container
        // We want the animation to start when the container hits the top (which is 0 initially)
        // and finish when we've scrolled through the container height - window height (the sticky duration)

        const scrollAmount = scrollTop - containerTop;
        const maxScroll = containerHeight - windowHeight;

        let scrollFraction = scrollAmount / maxScroll;
        scrollFraction = Math.min(1, Math.max(0, scrollFraction));

        const frameIndex = scrollFraction * (frameCount - 1);

        // Use requestAnimationFrame for smooth updating if needed, 
        // but direct render is often snappy enough for scroll
        coffee.frame = frameIndex;
        requestAnimationFrame(render);
    });

    // --- Other Animations (Fade In) ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, observerOptions);

    // Observe specific elements
    const animatedElements = document.querySelectorAll('.section-title, .about-text, .about-image, .benefit-card, .contact-form-container, .contact-info, .gallery-item');
    animatedElements.forEach(el => {
        el.classList.add('fade-in-section');
        observer.observe(el);
    });

    // --- Lightbox Logic ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    galleryItems.forEach(img => {
        img.parentNode.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });
});
