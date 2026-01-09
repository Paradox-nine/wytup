
        // Header scroll effect & active nav
        window.addEventListener('scroll', () => {
            document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);

            document.querySelectorAll('section[id]').forEach(section => {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 120 && rect.bottom >= 120) {
                    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
                    const link = document.querySelector(`nav a[href="#${section.id}"]`);
                    if (link) link.classList.add('active');
                }
            });
        });

        // Hero slider
        const slides = document.querySelectorAll('.hero-slide');
        let currentSlide = 0;
        function nextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }
        setInterval(nextSlide, 5000);
        slides[0].classList.add('active');

        // Majors interaction
        const info = {
            "Civil": "Planning, designing, and constructing infrastructure such as roads, bridges, dams, and buildings.",
            "Architecture": "Designing functional, safe, and aesthetic buildings combining art, engineering, and sustainability.",
            "Computer Engineering & IT": "The University of Egineering and Information Technology (CEIT) at WYTU is committed to developing skilled, innovative, and responsible engineering professionals through technology-based education and practical learning.",
            "Electrical Power": "Generation, transmission, distribution, and renewable energy systems.",
            "Electronic & Communication Engineering": "Electronic devices, telecommunications, signal processing, and embedded systems.",
            "Mechatronics": "Integration of mechanical, electronics, and control systems for robotics and automation.",
            "Mechanical": "Design and manufacturing of machines, engines, thermal systems, and industrial equipment.",
            "Chemical": "Chemical processes, material transformation, pharmaceuticals, and process safety.",
            "Metallurgical Engineering & Materials Science": "Study of metals and materials, including extraction, processing, alloy design, material testing, and development of advanced materials for industrial and technological applications.",
            "Textile": "Design, production, and processing of fibers, yarns, fabrics, and garments using modern textile technologies and sustainable manufacturing methods.",
            "Agriculture": "Application of engineering principles to agriculture, including farm machinery, irrigation systems, post-harvest technology, food processing, and sustainable agricultural practices."

        };

        const detail = document.getElementById('detail');
        const hexes = document.querySelectorAll('.hex');

        hexes.forEach(hex => {
            const major = hex.dataset.major;
            const desc = info[major] || "Innovative engineering education and cutting-edge research.";

            // Hover for desktop
            hex.addEventListener('mouseenter', () => {
                if (window.innerWidth > 968) {
                    detail.innerHTML = `<h2>${major}</h2><p>${desc}</p>`;
                    detail.classList.add('visible');
                    hex.classList.add('active');
                }
            });

            hex.addEventListener('mouseleave', () => {
                if (window.innerWidth > 968) {
                    hex.classList.remove('active');
                }
            });

            // Click/Tap for mobile & desktop
            hex.addEventListener('click', () => {
                detail.innerHTML = `<h2>${major}</h2><p>${desc}</p>`;
                detail.classList.add('visible');
                hex.classList.add('active');

                // Scroll detail into view on mobile
                if (window.innerWidth <= 968) {
                    detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });
        });

        // Optional: reset detail when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 968 && !e.target.closest('.hex') && !e.target.closest('.detail')) {
                detail.innerHTML = `<h2>Welcome to WYTU Majors</h2><p>Tap on any department hexagon to explore our innovative engineering programs.</p>`;
                detail.classList.remove('visible');
                hexes.forEach(h => h.classList.remove('active'));
            }
        });

        // Registration Modal
      
document.addEventListener('DOMContentLoaded', () => {

    const modal = document.getElementById('registration-modal');
    const regBtn = document.getElementById('reg-btn');
    const footerReg = document.getElementById('footer-reg');
    const closeBtn = document.getElementById('modal-close');

    function openModal(e) {
        e.preventDefault();
        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
    }

    regBtn?.addEventListener('click', openModal);
    footerReg?.addEventListener('click', openModal);

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

});

