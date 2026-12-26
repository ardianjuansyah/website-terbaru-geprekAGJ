// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
        const isActive = nav.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', String(isActive));
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('active')) {
            nav.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });

    document.addEventListener('click', (event) => {
        if (
            nav.classList.contains('active') &&
            !nav.contains(event.target) &&
            !hamburger.contains(event.target)
        ) {
            nav.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
}

// HEADER HIDE ON SCROLL (rAF-throttled)
const header = document.querySelector('.header');

if (header) {
    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;

        window.requestAnimationFrame(() => {
            const currentScroll = Math.max(0, window.scrollY || 0);
            const navOpen = nav && nav.classList.contains('active');

            if (currentScroll > lastScroll && currentScroll > 90 && !navOpen) {
                header.classList.add('hide');
            } else {
                header.classList.remove('hide');
            }

            lastScroll = currentScroll;
            ticking = false;
        });
    }, { passive: true });
}

// KARIR ACCORDION (hanya aktif di halaman karir)
const karirHeader = document.querySelector('.karir-box-header');
const karirBody = document.querySelector('.karir-body');

if (karirHeader && karirBody) {
    karirHeader.addEventListener('click', () => {
        const isCollapsed = karirBody.classList.toggle('is-collapsed');
        karirHeader.classList.toggle('collapsed', isCollapsed);
    });
}

// SMOOTH SCROLL-IN RINGAN (hanya elemen di bawah layar, 0ms delay LCP)
if ('IntersectionObserver' in window) {
    const targets = document.querySelectorAll(
        '.favorite-item, .promo-item, .menu-item, .menu-card, .promo-card, .profile-box, .mitra-image, .info-wrapper, .karir-box'
    );
    const viewportHeight = window.innerHeight || 800;

    const belowFold = [];
    targets.forEach((el) => {
        if (el.getBoundingClientRect().top > viewportHeight * 0.95) {
            el.classList.add('smooth-in');
            belowFold.push(el);
        }
    });

    if (belowFold.length > 0) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );
        belowFold.forEach((el) => observer.observe(el));
    }
}

// OUTLET SEARCH & FILTER (hanya aktif di halaman outlet)
const outletSearch = document.getElementById('outlet-search');
const outletProvince = document.getElementById('outlet-province');
const outletCount = document.getElementById('outlet-count');
const outletEmpty = document.getElementById('outlet-empty');

if (outletSearch && outletProvince) {
    const citySections = Array.from(document.querySelectorAll('.outlet-city'));
    const totalOutlets = document.querySelectorAll('.outlet-box').length;

    const filterOutlets = () => {
        const query = outletSearch.value.trim().toLowerCase();
        const selectedProv = outletProvince.value;
        let visibleCount = 0;

        citySections.forEach((section) => {
            const provName = section.dataset.province || '';
            const provMatch = !selectedProv || provName === selectedProv;
            let sectionVisible = 0;

            section.querySelectorAll('.outlet-box').forEach((box) => {
                const text = (provName + ' ' + box.textContent).toLowerCase();
                const isMatch = provMatch && (!query || text.includes(query));
                box.style.display = isMatch ? '' : 'none';
                if (isMatch) {
                    sectionVisible++;
                    visibleCount++;
                }
            });

            section.style.display = sectionVisible > 0 ? '' : 'none';
        });

        if (outletCount) {
            outletCount.textContent = `Menampilkan ${visibleCount} dari ${totalOutlets} outlet`;
        }
        if (outletEmpty) {
            outletEmpty.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    };

    outletSearch.addEventListener('input', filterOutlets);
    outletProvince.addEventListener('change', filterOutlets);
}
