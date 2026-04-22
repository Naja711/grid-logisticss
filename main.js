document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Form Submission Mockup
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Disable button
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                contactForm.reset();
                btn.textContent = originalText;
                btn.disabled = false;
                
                formStatus.textContent = 'Thank you! Your message has been sent. Our team will contact you shortly.';
                formStatus.style.color = '#4ade80'; // Green
                formStatus.style.marginTop = '1rem';
                formStatus.style.textAlign = 'center';
                
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);
            }, 1500);
        });
    }

    // Canvas Image Sequence Scrubbing on Scroll
    const canvas = document.getElementById('hero-canvas');
    const heroSection = document.getElementById('hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (canvas && heroSection) {
        const context = canvas.getContext('2d');
        const frameCount = 300;
        
        // Helper to format the frame number with leading zeros (e.g., 001, 010, 100)
        const currentFrame = index => (
            `assets/hero-sequence/ezgif-frame-${index.toString().padStart(3, '0')}.png`
        );
        
        // Set optimal canvas resolution for high quality rendering
        canvas.width = 1920;
        canvas.height = 1080;
        
        const images = [];
        let imagesLoaded = 0;
        
        // Function to draw a specific frame
        const renderFrame = index => {
            if (images[index] && images[index].complete) {
                context.drawImage(images[index], 0, 0, canvas.width, canvas.height);
            }
        };

        // Preload all 300 images
        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.onload = () => {
                imagesLoaded++;
                // Render the very first frame immediately once it loads
                if (i === 1) {
                    renderFrame(1);
                }
            };
            img.src = currentFrame(i);
            images[i] = img; // 1-indexed to match filenames intuitively
        }
        
        let scrollTimeout;
        
        window.addEventListener('scroll', () => {
            if (scrollTimeout) {
                window.cancelAnimationFrame(scrollTimeout);
            }
            
            scrollTimeout = window.requestAnimationFrame(() => {
                const scrolled = window.scrollY;
                const heroHeight = heroSection.offsetHeight - window.innerHeight;
                
                // Only scrub if within the hero section height (with a small buffer)
                if (scrolled >= 0 && scrolled <= heroHeight + 100) {
                    // Math.min ensures we don't go past 100%
                    const scrollFraction = Math.min(scrolled / heroHeight, 1);
                    
                    // Map scroll fraction to frame index (1 to 300)
                    const frameIndex = Math.min(
                        frameCount, 
                        Math.max(1, Math.floor(scrollFraction * frameCount) + 1)
                    );
                    
                    renderFrame(frameIndex);
                    
                    // Fade out the hero buttons and scroll indicator as we scroll down
                    if (heroContent) {
                        heroContent.style.opacity = Math.max(1 - (scrollFraction * 2.5), 0);
                        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                    }
                    
                    const scrollIndicator = document.querySelector('.scroll-indicator');
                    if (scrollIndicator) {
                        scrollIndicator.style.opacity = Math.max(1 - (scrollFraction * 5), 0);
                    }
                }
            });
        });
    }

    // Smooth Scroll for local links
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
});
