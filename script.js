  const menuBtn = document.getElementById('mobile-menu-btn');
        const navMenu = document.getElementById('nav-menu');
        const servicesMenu = document.getElementById('services-menu');

        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        servicesMenu.addEventListener('click', (e) => {
            if (window.innerWidth <= 992) {
                if (e.target.classList.contains('nav-link')) {
                    e.preventDefault();
                    servicesMenu.classList.toggle('open');
                }
            }
        });

        document.addEventListener('click', (e) => {
            if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = menuBtn.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });