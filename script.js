document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple interaction on the form button
    const initBtn = document.querySelector('.primary-btn');
    const inputField = document.querySelector('.glass-input');

    if(initBtn && inputField) {
        initBtn.addEventListener('click', () => {
            if(inputField.value.trim() !== '') {
                initBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
                setTimeout(() => {
                    initBtn.innerHTML = '<i class="fa-solid fa-check"></i> Initialized';
                    initBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                    inputField.value = '';
                    
                    setTimeout(() => {
                        initBtn.innerHTML = 'Initialize <i class="fa-solid fa-terminal"></i>';
                        initBtn.style.background = '';
                    }, 3000);
                }, 1500);
            } else {
                inputField.focus();
                inputField.style.borderColor = 'var(--secondary)';
                setTimeout(() => {
                    inputField.style.borderColor = '';
                }, 1000);
            }
        });
    }

    // Add glowing effect to project cards on mouse move
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Random dynamic movement for the profile card
    const profileCard = document.querySelector('.profile-card');
    if (profileCard) {
        const moveRandomly = () => {
            // Calculate random positions and slight rotation
            const randomX = Math.random() * 60 - 30; // -30px to 30px
            const randomY = Math.random() * 60 - 30; // -30px to 30px
            const randomRot = Math.random() * 6 - 3; // -3deg to 3deg
            
            profileCard.style.setProperty('--random-x', `${randomX}px`);
            profileCard.style.setProperty('--random-y', `${randomY}px`);
            profileCard.style.setProperty('--random-rot', `${randomRot}deg`);
        };

        // Trigger first movement shortly after load
        setTimeout(moveRandomly, 50);
        // Continue random movement every 3 seconds to match the CSS transition duration
        setInterval(moveRandomly, 3000);
    }
});
