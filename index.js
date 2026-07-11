(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        console.log('🚀 TANA\' ARTI – Initializing...');

        // Init semua sub-sistem interaksi
        initSoundSystem();
        initScrollAndNavigation();
        initPhilosophyOverlay();   // <-- Pastikan ini berjalan
        initTextureZoomLens();
        initIntersectionObserver();
        initStickyNavbar();
        initBackToTop();
        initModalCta();
        initCounterAnimation();
        initTiltEffect();

        console.log('✅ Semua modul telah diinisialisasi.');
    });

    // =============================================================
    // 1. SOUND SYSTEM
    // =============================================================
    function initSoundSystem() {
        const audio = document.getElementById('ambientAudio');
        const toggleBtn = document.getElementById('soundToggle');
        const soundIcon = document.getElementById('soundIcon');
        let isPlaying = false;

        if (!audio || !toggleBtn) {
            console.warn('⚠️ Audio element atau toggle tidak ditemukan.');
            return;
        }

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isPlaying) {
                audio.pause();
                soundIcon.textContent = '🔇';
                toggleBtn.style.background = 'rgba(255, 255, 255, 0.03)';
                isPlaying = false;
            } else {
                audio.play()
                    .then(() => {
                        soundIcon.textContent = '🔊';
                        toggleBtn.style.background = 'rgba(201, 169, 110, 0.2)';
                        isPlaying = true;
                    })
                    .catch((error) => {
                        console.warn('Audio play blocked or failed: ', error);
                        soundIcon.textContent = '⚠️';
                        setTimeout(() => { soundIcon.textContent = '🔇'; }, 1000);
                    });
            }
        });
    }

    // =============================================================
    // 2. NAVIGASI & CTA (menggunakan modal)
    // =============================================================
    function initScrollAndNavigation() {
        const scrollIndicator = document.getElementById('scrollIndicator');
        const btnExplore = document.getElementById('btnExplore');
        const btnPrimary = document.getElementById('btnPrimary');
        const btnFinalCta = document.getElementById('btnFinalCta');

        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                document.getElementById('narrative')?.scrollIntoView({ behavior: 'smooth' });
            });
        }
        if (btnExplore) {
            btnExplore.addEventListener('click', () => {
                document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' });
            });
        }

        const openModal = () => {
            const modal = document.getElementById('ctaModal');
            if (modal) {
                modal.classList.add('active');
                modal.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            } else {
                console.warn('⚠️ Modal CTA tidak ditemukan.');
            }
        };

        if (btnPrimary) {
            btnPrimary.addEventListener('click', openModal);
        }
        if (btnFinalCta) {
            btnFinalCta.addEventListener('click', openModal);
        }
    }

    // =============================================================
    // 3. PHILOSOPHY OVERLAY – DIPERBAIKI DENGAN LOG & HANDLING
    // =============================================================
    function initPhilosophyOverlay() {
        console.log('🔄 Inisialisasi Philosophy Overlay...');

        const motifData = {
            1: {
                icon: '',
                name: 'Naga Jaga',
                color: 'Emas Tua · Pelindung macro',
                philosophy: 'Naga dalam kosmologi spiritual Dayak merupakan manifestasi penguasa alam air dan bawah tanah yang bijaksana. Motif ini bertindak sebagai perisai spiritual makro bagi seluruh gerbang kampung halaman, melindungi entitas komunal dari ancaman energi negatif luar serta marabahaya.',
                symbolism: 'Simbolisme: Benteng pertahanan gaib, stabilitas komunal, dan kepemimpinan adat yang sakral.'
            },
            2: {
                icon: '',
                name: 'Burung Tingang',
                color: 'Merah Tanah · Panglima Langit',
                philosophy: 'Burung Enggang (Tingang) adalah simbol kedaulatan absolut dan perantara dunia atas dengan manusia. Ditenun khusus sebagai perlindungan bagi para jiwa pejuang agung agar memiliki kedaulatan berpikir, kebebasan, dan derajat kehormatan yang tinggi di medan juang kehidupan.',
                symbolism: 'Simbolisme: Kemerdekaan jiwa, perlindungan penguasa langit, dan keberanian tanpa batas.'
            },
            3: {
                icon: '',
                name: 'Tali Nyawa',
                color: 'Hitam-Putih · Siklus Abadi',
                philosophy: 'Manifestasi dari jalinan akar prasejarah Kalimantan yang tak terputus. Menggambarkan dualitas kosmos (baik-buruk, hidup-mati) dalam harmoni yang sempurna. Ditenun untuk memperkuat ikatan kekeluargaan dan jaring pemikat rezeki bagi keturunan selanjutnya.',
                symbolism: 'Simbolisme: Kontinuitas warisan budaya, jalinan cinta kasih yang kokoh, dan keseimbangan hidup.'
            }
        };

        // Ambil elemen-elemen overlay
        const overlay = document.getElementById('motifOverlay');
        const closeBtn = document.getElementById('closeOverlay');
        const detailIcon = document.getElementById('detailIcon');
        const detailName = document.getElementById('detailName');
        const detailColor = document.getElementById('detailColor');
        const detailPhilosophy = document.getElementById('detailPhilosophy');
        const detailSymbolism = document.getElementById('detailSymbolism');

        // Validasi: jika salah satu elemen tidak ada, beri peringatan dan hentikan
        if (!overlay || !closeBtn || !detailIcon || !detailName || !detailColor || !detailPhilosophy || !detailSymbolism) {
            console.error('❌ Elemen overlay tidak lengkap! Periksa ID di HTML.');
            console.error({ overlay, closeBtn, detailIcon, detailName, detailColor, detailPhilosophy, detailSymbolism });
            return;
        }

        console.log('✅ Elemen overlay ditemukan.');

        // Fungsi membuka detail motif
        function openMotifDetail(motifId) {
            const data = motifData[motifId];
            if (!data) {
                console.warn(`⚠️ Data motif dengan ID ${motifId} tidak ditemukan.`);
                return;
            }

            // Isi konten
            detailIcon.textContent = data.icon;
            detailName.textContent = data.name;
            detailColor.textContent = data.color;
            detailPhilosophy.textContent = data.philosophy;
            detailSymbolism.textContent = data.symbolism;

            // Tampilkan overlay
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';

            console.log(`📖 Menampilkan detail motif: ${data.name}`);
        }

        // Fungsi menutup overlay
        function closeOverlayFn() {
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            document.querySelectorAll('.motif-card').forEach(c => c.classList.remove('active'));
            console.log('🔒 Overlay ditutup.');
        }

        // Event listener untuk setiap card motif
        const motifCards = document.querySelectorAll('.motif-card');
        if (motifCards.length === 0) {
            console.warn('⚠️ Tidak ada .motif-card ditemukan.');
        } else {
            console.log(`🔍 Menemukan ${motifCards.length} card motif.`);
        }

        motifCards.forEach((card, index) => {
            card.addEventListener('click', function (e) {
                e.stopPropagation();
                const motifId = this.getAttribute('data-motif');
                console.log(`🖱️ Card motif #${index} diklik, ID = ${motifId}`);

                // Hapus class active dari semua card
                document.querySelectorAll('.motif-card').forEach(c => c.classList.remove('active'));
                this.classList.add('active');

                // Buka overlay
                openMotifDetail(motifId);
            });
        });

        // Tutup overlay saat tombol close diklik
        closeBtn.addEventListener('click', closeOverlayFn);

        // Tutup overlay saat klik di luar card
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeOverlayFn();
            }
        });

        // Tutup overlay dengan tombol Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeOverlayFn();
            }
        });

        console.log('✅ Philosophy Overlay siap digunakan.');
    }

    // =============================================================
    // 4. TEXTURE LENS
    // =============================================================
    function initTextureZoomLens() {
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach((card) => {
            const imageContainer = card.querySelector('.product-image');
            const lens = card.querySelector('.texture-lens');
            const textureUrl = card.getAttribute('data-texture');
            if (!imageContainer || !lens || !textureUrl) return;
            lens.style.backgroundImage = `url('${textureUrl}')`;

            function handleZoom(e) {
                if (e.cancelable) e.preventDefault();
                const rect = imageContainer.getBoundingClientRect();
                let clientX = e.clientX;
                let clientY = e.clientY;
                if (e.touches && e.touches.length > 0) {
                    clientX = e.touches[0].clientX;
                    clientY = e.touches[0].clientY;
                }
                let x = clientX - rect.left;
                let y = clientY - rect.top;
                const lensSize = lens.offsetWidth || 140;
                const halfLens = lensSize / 2;
                x = Math.min(Math.max(x, halfLens), rect.width - halfLens);
                y = Math.min(Math.max(y, halfLens), rect.height - halfLens);
                lens.style.left = (x - halfLens) + 'px';
                lens.style.top = (y - halfLens) + 'px';
                const percentX = (x / rect.width) * 100;
                const percentY = (y / rect.height) * 100;
                lens.style.backgroundPosition = `${percentX}% ${percentY}%`;
            }

            imageContainer.addEventListener('mouseenter', (e) => {
                lens.classList.add('active');
                handleZoom(e);
            });
            imageContainer.addEventListener('mousemove', handleZoom);
            imageContainer.addEventListener('mouseleave', () => lens.classList.remove('active'));
            imageContainer.addEventListener('touchstart', (e) => {
                lens.classList.add('active');
                handleZoom(e);
            }, { passive: false });
            imageContainer.addEventListener('touchmove', handleZoom, { passive: false });
            imageContainer.addEventListener('touchend', () => lens.classList.remove('active'));
        });
    }

    // =============================================================
    // 5. INTERSECTION OBSERVER
    // =============================================================
    function initIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        const elementsToObserve = [
            'narrativeText', 'narrativeImage',
            'philosophyHeader', 'motifGrid',
            'showroomHeader', 'productGrid',
            'impactHeader', 'statsGrid', 'testimonialContainer',
            'finalCtaContent'
        ];

        elementsToObserve.forEach(id => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
    }

    // =============================================================
    // 6. STICKY NAVBAR + PROGRESS BAR
    // =============================================================
    function initStickyNavbar() {
        const navbar = document.getElementById('navbar');
        const progress = document.getElementById('readingProgress');
        if (!navbar) return;

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY > 80) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            if (progress) {
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progressPercent = (scrollY / docHeight) * 100;
                progress.style.width = Math.min(progressPercent, 100) + '%';
            }
        });
    }

    // =============================================================
    // 7. BACK TO TOP
    // =============================================================
    function initBackToTop() {
        const btn = document.getElementById('backToTop');
        if (!btn) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 600) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });

        btn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // =============================================================
    // 8. MODAL CTA
    // =============================================================
    function initModalCta() {
        const modal = document.getElementById('ctaModal');
        const closeBtn = document.getElementById('modalClose');
        const form = document.getElementById('modalForm');

        if (!modal || !closeBtn) return;

        const closeModal = () => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = form.querySelector('input[type="email"]').value;
                if (email) {
                    alert('Terima kasih! E-Book akan dikirim ke ' + email);
                    closeModal();
                    form.reset();
                }
            });
        }
    }

    // =============================================================
    // 9. COUNTER ANIMATION
    // =============================================================
    function initCounterAnimation() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        if (!counters.length) return;

        let animated = false;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    counters.forEach(counter => {
                        const target = parseInt(counter.getAttribute('data-count'), 10);
                        let current = 0;
                        const increment = Math.ceil(target / 40);
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                current = target;
                                clearInterval(timer);
                            }
                            counter.textContent = current + (target > 100 ? '+' : '');
                        }, 40);
                    });
                }
            });
        }, { threshold: 0.5 });

        const grid = document.getElementById('statsGrid');
        if (grid) observer.observe(grid);
    }

    // =============================================================
    // 10. 3D TILT EFFECT pada SEMUA motif card (TAPI HATI-HATI JANGAN MENGANGKAT KLIK)
    // =============================================================
    function initTiltEffect() {
        const cards = document.querySelectorAll('.motif-card');
        if (!cards.length) return;

        cards.forEach(card => {
            // Gunakan pointer events agar tidak mengganggu klik
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -6;
                const rotateY = ((x - centerX) / centerX) * 6;
                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
                card.style.transition = 'transform 0.1s ease';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
                card.style.transition = 'transform 0.5s ease';
            });
        });
    }
    // =============================================================
// 11. HAMBURGER MENU TOGGLE
// =============================================================
function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (!hamburger || !navLinks) return;

    // Toggle menu saat hamburger diklik
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Tutup menu saat link diklik
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // Tutup menu saat klik di luar
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        }
    });
}

// Panggil di dalam DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    // ... semua inisialisasi lain ...
    initHamburger();
});

})();

