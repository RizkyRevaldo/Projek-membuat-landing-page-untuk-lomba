
(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', () => {
        // Init semua sub-sistem interaksi
        initSoundSystem();
        initScrollAndNavigation();
        initPhilosophyOverlay();
        initTextureZoomLens();
        initIntersectionObserver();
    });

    // =============================================================
    // 1. ADVANCED SOUND SYSTEM (AMBIENT LAYER)
    // =============================================================
    function initSoundSystem() {
        const audio = document.getElementById('ambientAudio');
        const toggleBtn = document.getElementById('soundToggle');
        const soundIcon = document.getElementById('soundIcon');
        let isPlaying = false;

        if (!audio || !toggleBtn) return;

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
                        console.warn("Audio play blocked or failed: ", error);
                        soundIcon.textContent = '⚠️';
                        setTimeout(() => { soundIcon.textContent = '🔇'; }, 1000);
                    });
            }
        });
    }

    // =============================================================
    // 2. NAVIGASI SMOOTH SCROLL & INTERAKSI CTA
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

        // Efek Micro-Feedback Premium dengan Pencegahan Double Submission Beruntun
        const ctaFeedback = function(buttonElement, loadingText, originalText, alertMessage) {
            buttonElement.addEventListener('click', function(e) {
                e.preventDefault();
                if (this.classList.contains('processing')) return;

                this.classList.add('processing');
                this.textContent = loadingText;
                this.style.opacity = '0.7';

                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.opacity = '1';
                    this.classList.remove('processing');
                    alert(alertMessage);
                }, 1000);
            });
        };

        if (btnPrimary) {
            ctaFeedback(btnPrimary, '✨ Membuka Gerbang...', 'Tenunkan Kisahmu', '🔥 TANA\' ARTI: "Setiap helai benang menyimpan doa. Terima kasih telah menjaga warisan leluhur bersama kami."');
        }
        if (btnFinalCta) {
            ctaFeedback(btnFinalCta, '🌿 Merangkai Doa...', 'Tenunkan Kisahmu Sekarang', '🌿 TANA\' ARTI: "Dengan setiap helai mahakarya pilihanmu, kedaulatan ekonomi perempuan penenun mandiri ditegakkan."');
        }
    }

    // =============================================================
    // 3. PHILOSOPHY: PATTERN DECODER DATA INJECTION
    // =============================================================
    function initPhilosophyOverlay() {
        const motifData = {
            1: {
                icon: '🐉',
                name: 'Naga Jaga',
                color: 'Emas Tua · Pelindung macro',
                philosophy: 'Naga dalam kosmologi spiritual Dayak merupakan manifestasi penguasa alam air dan bawah tanah yang bijaksana. Motif ini bertindak sebagai perisai spiritual makro bagi seluruh gerbang kampung halaman, melindungi entitas komunal dari ancaman energi negatif luar serta marabahaya.',
                symbolism: 'Simbolisme: Benteng pertahanan gaib, stabilitas komunal, dan kepemimpinan adat yang sakral.'
            },
            2: {
                icon: '🦅',
                name: 'Burung Tingang',
                color: 'Merah Tanah · Panglima Langit',
                philosophy: 'Burung Enggang (Tingang) adalah simbol kedaulatan absolut dan perantara dunia atas dengan manusia. Ditenun khusus sebagai perlindungan bagi para jiwa pejuang agung agar memiliki kedaulatan berpikir, kebebasan, dan derajat kehormatan yang tinggi di medan juang kehidupan.',
                symbolism: 'Simbolisme: Kemerdekaan jiwa, perlindungan penguasa langit, dan keberanian tanpa batas.'
            },
            3: {
                icon: '♾️',
                name: 'Tali Nyawa',
                color: 'Hitam-Putih · Siklus Abadi',
                philosophy: 'Manifestasi dari jalinan akar prasejarah Kalimantan yang tak terputus. Menggambarkan dualitas kosmos (baik-buruk, hidup-mati) dalam harmoni yang sempurna. Ditenun untuk memperkuat ikatan kekeluargaan dan jaring pemikat rezeki bagi keturunan selanjutnya.',
                symbolism: 'Simbolisme: Kontinuitas warisan budaya, jalinan cinta kasih yang kokoh, dan keseimbangan hidup.'
            }
        };

        const overlay = document.getElementById('motifOverlay');
        const closeBtn = document.getElementById('closeOverlay');
        const detailIcon = document.getElementById('detailIcon');
        const detailName = document.getElementById('detailName');
        const detailColor = document.getElementById('detailColor');
        const detailPhilosophy = document.getElementById('detailPhilosophy');
        const detailSymbolism = document.getElementById('detailSymbolism');

        if (!overlay || !closeBtn) return;

        function openMotifDetail(motifId) {
            const data = motifData[motifId];
            if (!data) return;

            detailIcon.textContent = data.icon;
            detailName.textContent = data.name;
            detailColor.textContent = data.color;
            detailPhilosophy.textContent = data.philosophy;
            detailSymbolism.textContent = data.symbolism;

            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }

        function closeOverlayFn() {
            overlay.classList.remove('active');
            overlay.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            document.querySelectorAll('.motif-card').forEach(c => c.classList.remove('active'));
        }

        document.querySelectorAll('.motif-card').forEach(card => {
            card.addEventListener('click', function (e) {
                e.stopPropagation();
                const motifId = this.getAttribute('data-motif');
                document.querySelectorAll('.motif-card').forEach(c => c.classList.remove('active'));
                this.classList.add('active');
                openMotifDetail(motifId);
            });
        });

        closeBtn.addEventListener('click', closeOverlayFn);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) closeOverlayFn(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOverlayFn(); });
    }

    // =============================================================
    // 4. DIGITAL SHOWROOM: RESPONSIVE MICRO-TEXTURE LENS (TOUCH & MOUSE)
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
                // Siasat Kritis Mobile: Mencegah halaman bergulir saat berinteraksi dengan lensa tekstur produk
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

            // Memperbaiki Bugs Mobile: Flag passive diset ke false agar preventDefault dapat dieksekusi secara legal oleh browser
            imageContainer.addEventListener('touchstart', (e) => {
                lens.classList.add('active');
                handleZoom(e);
            }, { passive: false });
            imageContainer.addEventListener('touchmove', handleZoom, { passive: false });
            imageContainer.addEventListener('touchend', () => lens.classList.remove('active'));
        });
    }

    // =============================================================
    // 5. INTERSECTION OBSERVER (PERFORMA ANIMASI BERTAHAP)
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

})();