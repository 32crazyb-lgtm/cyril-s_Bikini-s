document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. LOADER ---
    const loader = document.querySelector('.loader');
    const loaderSpans = document.querySelectorAll('.loader-text span');
    
    // Wait for animation to finish then exit
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Enable scrolling
        
        // Trigger Hero entry
        setTimeout(() => {
            document.querySelector('.hero').classList.add('active');
        }, 500);
    }, 2500); // 2.5s total clean load time

    // --- 2. CUSTOM CURSOR ---
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    const links = document.querySelectorAll('a, button, .menu-btn, .carousel-item');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Follower delay
        setTimeout(() => {
            follower.style.left = e.clientX + 'px';
            follower.style.top = e.clientY + 'px';
        }, 50);
    });

    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            document.body.classList.add('cursor-hover');
        });
        link.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
        });
    });

    // --- 3. HERO REVEAL (MAGICAL TRANSFORMATION) ---
    const hero = document.getElementById('hero');
    const revealBtn = document.getElementById('revealBtn');
    let isRevealed = false;

    revealBtn.addEventListener('click', () => {
        isRevealed = !isRevealed;
        if (isRevealed) {
            hero.classList.add('revealed');
            revealBtn.querySelector('.btn-text').textContent = 'Back to Reality';
        } else {
            hero.classList.remove('revealed');
            revealBtn.querySelector('.btn-text').textContent = 'Reveal the Look ✨';
        }
    });

    // Optional: Reveal on scroll
    /*
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY > 100 && !isRevealed) {
             hero.classList.add('revealed');
             isRevealed = true;
        }
    });
    */

    // --- 4. INTERSECTION OBSERVER (SCROLL ANIMATIONS) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });

    // --- 5. MAGNETIC BUTTONS ---
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            btn.querySelector('.btn-fill').style.transform = `translateX(${x * 0.1}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
            btn.querySelector('.btn-fill').style.transform = 'scaleX(0)'; // Reset fill
        });
    });

});
