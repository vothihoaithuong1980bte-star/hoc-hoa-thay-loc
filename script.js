document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // GLOBAL FLAGS (performance)
    // ==========================================================================
    let isPageVisible = document.visibilityState === 'visible';

    document.addEventListener('visibilitychange', () => {
        isPageVisible = document.visibilityState === 'visible';
    });

    // ==========================================================================
    // STICKY HEADER & ACTIVE NAV LINK TRACKING
    // ==========================================================================
    const header = document.querySelector('.main-header');
    const sections = document.querySelectorAll('section, footer');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
        // Add scrolled class to header
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active link tracking on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset for fixed header
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger on load

    // ==========================================================================
    // MOBILE NAV MENU TOGGLE
    // ==========================================================================
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target) && navMenu.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // ==========================================================================
    // BUTTON RIPPLE EFFECT
    // ==========================================================================
    const rippleButtons = document.querySelectorAll('.btn-ripple');

    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const existingRipples = this.querySelectorAll('.ripple');
            existingRipples.forEach(r => r.remove());

            const circle = document.createElement('span');
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;

            const rect = this.getBoundingClientRect();
            
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            circle.classList.add('ripple');

            this.appendChild(circle);

            circle.addEventListener('animationend', () => {
                circle.remove();
            });
        });
    });

    // ==========================================================================
    // COUNTER (STATISTICS) ANIMATION UPGRADE
    // ==========================================================================
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const suffix = stat.getAttribute('data-suffix') || '';
            const duration = 2000; // ms
            const stepTime = Math.max(Math.floor(duration / target), 15);
            let current = 0;
            
            const increment = target > 100 ? Math.ceil(target / 100) : 1;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + suffix;
                    clearInterval(timer);
                } else {
                    stat.textContent = current + suffix;
                }
            }, stepTime);
        });
    };

    if (statsSection && statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateCounters();
                    animated = true;
                    statsObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });

        statsObserver.observe(statsSection);
    }

    // ==========================================================================
    // SCROLL REVEAL (FADE-IN SECTIONS) WITH AUTOMATIC STAGGER
    // ==========================================================================
    const revealElements = document.querySelectorAll('.fade-in-section');
    
    // Automatically apply transition-delay to children of grids for stagger effect
    const grids = document.querySelectorAll('.features-grid, .why-us-grid, .stats-grid, .lessons-grid');
    grids.forEach(grid => {
        const children = grid.querySelectorAll('.fade-in-section');
        children.forEach((child, index) => {
            child.style.transitionDelay = `${index * 0.12}s`;
        });
    });

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    // ==========================================================================
    // TOAST HELPER
    // ==========================================================================
    const toastEl = document.getElementById('toast');
    let toastTimer = null;

    const showToast = (message, duration = 3200) => {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('show');
        }, duration);
    };

    // ==========================================================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ==========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ==========================================================================
    // MODAL DIALOG CONTROLLER (Bắt đầu học)
    // ==========================================================================
    const startModal = document.getElementById('startModal');
    const modalOpenButtons = [
        document.getElementById('headerStartBtn'),
        document.getElementById('heroStartBtn'),
        document.getElementById('heroExploreBtn'),
        document.getElementById('ctaBtn')
    ];
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    if (startModal && modalCloseBtn) {
        // Remove hidden attribute so CSS can control visibility via .active
        startModal.removeAttribute('hidden');

        const openModal = () => {
            startModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            modalCloseBtn.focus();
        };

        const closeModal = () => {
            startModal.classList.remove('active');
            document.body.style.overflow = '';
        };

        modalOpenButtons.forEach(btn => {
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    openModal();
                });
            }
        });

        modalCloseBtn.addEventListener('click', closeModal);

        startModal.addEventListener('click', (e) => {
            if (e.target === startModal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && startModal.classList.contains('active')) {
                closeModal();
            }
        });

        const actionMessages = {
            quiz: '📝 Ngân hàng đề thi sẽ sớm ra mắt. Hãy theo dõi nhé!',
            ai: '🤖 AI Gia sư đang được huấn luyện. Sắp có mặt rồi!'
        };

        const optionCards = document.querySelectorAll('.modal-option-card');
        optionCards.forEach(card => {
            card.addEventListener('click', () => {
                const action = card.getAttribute('data-action');
                closeModal();
                if (action === 'lessons') {
                    const lessonsSection = document.getElementById('lessons');
                    if (lessonsSection) {
                        const top = lessonsSection.getBoundingClientRect().top + window.scrollY - 80;
                        window.scrollTo({ top, behavior: 'smooth' });
                    }
                    showToast('📚 Đã chuyển tới danh sách bài học');
                } else {
                    const message = actionMessages[action] || 'Tính năng đang được phát triển.';
                    showToast(message);
                }
            });
        });
    }

    // ==========================================================================
    // LESSONS: FILTER TABS + OPEN LESSON
    // ==========================================================================
    const lessonTabs = document.querySelectorAll('.lesson-tab');
    const lessonCards = document.querySelectorAll('.lesson-card');

    if (lessonTabs.length && lessonCards.length) {
        lessonTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const grade = tab.getAttribute('data-grade');

                lessonTabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');

                lessonCards.forEach(card => {
                    const cardGrade = card.getAttribute('data-grade');
                    if (grade === 'all' || cardGrade === grade) {
                        card.classList.remove('is-hidden');
                    } else {
                        card.classList.add('is-hidden');
                    }
                });
            });
        });
    }

    document.querySelectorAll('.lesson-btn').forEach(btn => {
        // Chỉ hiện toast nếu chưa có link bài học thật
        if (btn.tagName === 'A' && btn.getAttribute('href') && !btn.getAttribute('href').startsWith('#')) {
            return;
        }
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const name = btn.getAttribute('data-lesson') || 'Bài học';
            showToast(`📖 Nội dung «${name}» đang được biên soạn. Sắp có video & bài tập!`);
        });
    });

    // ==========================================================================
    // FLOATING BACK TO TOP BUTTON
    // ==========================================================================
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================================================
    // BACKGROUND PARTICLES & MOLECULAR NETWORK CANVAS
    // ==========================================================================
    const bgCanvas = document.getElementById('bg-particles-canvas');
    if (bgCanvas) {
        const ctx = bgCanvas.getContext('2d');
        let particles = [];
        let width = bgCanvas.width = window.innerWidth;
        let height = bgCanvas.height = window.innerHeight;
        
        window.addEventListener('resize', () => {
            width = bgCanvas.width = window.innerWidth;
            height = bgCanvas.height = window.innerHeight;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.35;
                this.vy = (Math.random() - 0.5) * 0.35;
                this.radius = Math.random() * 2 + 1;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(37, 99, 235, 0.12)';
                ctx.fill();
            }
        }

        const particleCount = Math.min(Math.floor((width * height) / 25000), 55);
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        let mouseX = null;
        let mouseY = null;
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        window.addEventListener('mouseleave', () => {
            mouseX = null;
            mouseY = null;
        });

        const animateBg = () => {
            if (!isPageVisible) {
                requestAnimationFrame(animateBg);
                return;
            }
            ctx.clearRect(0, 0, width, height);
            
            particles.forEach((p, idx) => {
                p.update();
                p.draw();
                
                for (let j = idx + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(37, 99, 235, ${0.08 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }

                if (mouseX !== null && mouseY !== null) {
                    const dx = p.x - mouseX;
                    const dy = p.y - mouseY;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 140) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouseX, mouseY);
                        ctx.strokeStyle = `rgba(6, 182, 212, ${0.1 * (1 - dist / 140)})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(animateBg);
        };

        // Luôn chạy particle background (nhẹ, không gây chóng mặt)
        animateBg();
    }

    // ==========================================================================
    // HERO 3D INTERACTIVE CHEMISTRY CANVAS
    // ==========================================================================
    const heroCanvas = document.getElementById('chemistry-hero-canvas');
    if (heroCanvas) {
        const ctx = heroCanvas.getContext('2d');
        const size = 500;
        heroCanvas.width = size;
        heroCanvas.height = size;
        
        let time = 0;
        let mouse = { x: 250, y: 250, targetX: 250, targetY: 250 };
        
        // Mouse interaction detection
        heroCanvas.addEventListener('mousemove', (e) => {
            const rect = heroCanvas.getBoundingClientRect();
            mouse.targetX = e.clientX - rect.left;
            mouse.targetY = e.clientY - rect.top;
        });
        
        heroCanvas.addEventListener('mouseleave', () => {
            mouse.targetX = 250;
            mouse.targetY = 250;
        });

        // Initialize bubbles inside flask
        let bubbles = [];
        for (let i = 0; i < 18; i++) {
            bubbles.push({
                x: 180 + Math.random() * 140,
                y: 280 + Math.random() * 110,
                r: Math.random() * 4 + 2,
                vy: Math.random() * 0.8 + 0.4,
                wiggleSpeed: Math.random() * 0.04 + 0.02,
                wiggleScale: Math.random() * 3 + 1,
                phase: Math.random() * Math.PI * 2
            });
        }

        // Initialize gas steam particles
        let steamParticles = [];

        // 3D Math rotation helper
        const rotate3D = (x, y, z, angleX, angleY) => {
            const cosY = Math.cos(angleY);
            const sinY = Math.sin(angleY);
            let x1 = x * cosY - z * sinY;
            let z1 = x * sinY + z * cosY;

            const cosX = Math.cos(angleX);
            const sinX = Math.sin(angleX);
            let y2 = y * cosX - z1 * sinX;
            let z2 = y * sinX + z1 * cosX;

            return { x: x1, y: y2, z: z2 };
        };

        // Molecular atomic data structures
        const molLeft = {
            cx: 110,
            cy: 160,
            cz: 0,
            atoms: [
                { x: 0, y: 0, z: 0, color: '#ef4444', size: 16, label: 'O' },
                { x: -35, y: 35, z: 12, color: '#f8fafc', size: 9, label: 'H' },
                { x: 35, y: 35, z: -12, color: '#f8fafc', size: 9, label: 'H' }
            ],
            bonds: [
                { from: 0, to: 1 },
                { from: 0, to: 2 }
            ]
        };

        const molRight = {
            cx: 390,
            cy: 330,
            cz: 0,
            atoms: [
                { x: 0, y: 0, z: 0, color: '#1e293b', size: 15, label: 'C' },
                { x: -45, y: 0, z: 5, color: '#ef4444', size: 12, label: 'O' },
                { x: 45, y: 0, z: -5, color: '#ef4444', size: 12, label: 'O' }
            ],
            bonds: [
                { from: 0, to: 1, double: true },
                { from: 0, to: 2, double: true }
            ]
        };

        // Width logic of flared Erlenmeyer flask
        const getFlaskHalfWidth = (y) => {
            if (y < 220) return 22; // Neck
            if (y > 390) return 110;
            const t = (y - 220) / (390 - 220); // 0 to 1
            return 22 + t * 88; // Linear flare
        };

        const render3DMolecule = (mol, time, mouseOffsetX, mouseOffsetY) => {
            const rotX = time * 0.008 + mouseOffsetY * 0.003;
            const rotY = time * 0.012 + mouseOffsetX * 0.003;
            
            // Calculate actual hovering position
            const hoverY = mol.cy + Math.sin(time * 0.02) * 12;
            
            // Compute 3D positions
            let rotatedAtoms = mol.atoms.map(atom => {
                const rot = rotate3D(atom.x, atom.y, atom.z, rotX, rotY);
                return {
                    x: mol.cx + rot.x,
                    y: hoverY + rot.y,
                    z: rot.z,
                    color: atom.color,
                    size: atom.size,
                    label: atom.label
                };
            });

            // Gather items for painter's depth sorting
            let drawItems = [];
            
            // Add atoms
            rotatedAtoms.forEach((atom, idx) => {
                drawItems.push({
                    type: 'atom',
                    z: atom.z,
                    x: atom.x,
                    y: atom.y,
                    size: atom.size,
                    color: atom.color,
                    label: atom.label
                });
            });

            // Add bonds
            mol.bonds.forEach(bond => {
                const a1 = rotatedAtoms[bond.from];
                const a2 = rotatedAtoms[bond.to];
                drawItems.push({
                    type: 'bond',
                    z: (a1.z + a2.z) / 2,
                    x1: a1.x,
                    y1: a1.y,
                    x2: a2.x,
                    y2: a2.y,
                    double: bond.double
                });
            });

            // Sort depth: back to front
            drawItems.sort((a, b) => a.z - b.z);

            // Draw items
            drawItems.forEach(item => {
                if (item.type === 'bond') {
                    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
                    if (item.double) {
                        // Double bond offsets
                        ctx.lineWidth = 3;
                        
                        const dx = item.x2 - item.x1;
                        const dy = item.y2 - item.y1;
                        const len = Math.sqrt(dx*dx + dy*dy);
                        const nx = -dy / len * 3;
                        const ny = dx / len * 3;
                        
                        ctx.beginPath();
                        ctx.moveTo(item.x1 + nx, item.y1 + ny);
                        ctx.lineTo(item.x2 + nx, item.y2 + ny);
                        ctx.stroke();

                        ctx.beginPath();
                        ctx.moveTo(item.x1 - nx, item.y1 - ny);
                        ctx.lineTo(item.x2 - nx, item.y2 - ny);
                        ctx.stroke();
                    } else {
                        // Single bond
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.moveTo(item.x1, item.y1);
                        ctx.lineTo(item.x2, item.y2);
                        ctx.stroke();
                    }
                } else if (item.type === 'atom') {
                    // Atom sphere gradient
                    const radGrad = ctx.createRadialGradient(
                        item.x - item.size * 0.25, 
                        item.y - item.size * 0.25, 
                        item.size * 0.05, 
                        item.x, 
                        item.y, 
                        item.size
                    );
                    
                    radGrad.addColorStop(0, '#ffffff');
                    radGrad.addColorStop(0.3, item.color);
                    radGrad.addColorStop(1, darkenColor(item.color, 0.4));
                    
                    ctx.beginPath();
                    ctx.arc(item.x, item.y, item.size, 0, Math.PI * 2);
                    ctx.fillStyle = radGrad;
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = `rgba(30, 41, 59, 0.1)`;
                    ctx.fill();
                    ctx.shadowBlur = 0; // reset
                    
                    // Simple text elements
                    ctx.fillStyle = item.color === '#f8fafc' ? '#475569' : '#ffffff';
                    ctx.font = `bold ${item.size * 0.9}px Outfit`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(item.label, item.x, item.y);
                }
            });
        };

        const darkenColor = (hex, percent) => {
            if (hex.startsWith('#')) {
                // simple colors
                if (hex === '#ef4444') return '#991b1b';
                if (hex === '#f8fafc') return '#cbd5e1';
                if (hex === '#1e293b') return '#0f172a';
            }
            return hex;
        };

        const drawGlassware = (time, mouseOffsetX, mouseOffsetY) => {
            const cx = 250;
            const cy = 260;
            
            // Flask base values
            const baseWidth = 220;
            const neckWidth = 44;
            const flaskTop = 140;
            const flaskBottom = 390;
            
            ctx.save();
            // Tiny glass float effect
            ctx.translate(0, Math.sin(time * 0.015) * 5);

            // ==========================================
            // LIQUID
            // ==========================================
            const liquidLevel = 270;
            ctx.beginPath();
            ctx.moveTo(cx - getFlaskHalfWidth(flaskBottom), flaskBottom);
            
            // Draw left edge
            for (let y = flaskBottom; y >= liquidLevel; y -= 5) {
                ctx.lineTo(cx - getFlaskHalfWidth(y), y);
            }
            
            // Waving liquid surface
            for (let x = cx - getFlaskHalfWidth(liquidLevel); x <= cx + getFlaskHalfWidth(liquidLevel); x += 5) {
                const wave = Math.sin(time * 0.04 + x * 0.03 + mouseOffsetX * 0.01) * 4;
                ctx.lineTo(x, liquidLevel + wave);
            }
            
            // Draw right edge
            for (let y = liquidLevel; y <= flaskBottom; y += 5) {
                ctx.lineTo(cx + getFlaskHalfWidth(y), y);
            }
            
            ctx.closePath();
            
            // Color changing liquid gradient
            const liquidGrad = ctx.createLinearGradient(cx, liquidLevel, cx, flaskBottom);
            liquidGrad.addColorStop(0, 'rgba(6, 182, 212, 0.85)'); // Cyan
            liquidGrad.addColorStop(0.6, 'rgba(37, 99, 235, 0.85)'); // Blue
            liquidGrad.addColorStop(1, 'rgba(29, 78, 216, 0.9)'); // Dark Blue
            
            ctx.fillStyle = liquidGrad;
            ctx.fill();

            // ==========================================
            // BUBBLES
            // ==========================================
            bubbles.forEach(b => {
                b.y -= b.vy;
                b.x += Math.sin(time * b.wiggleSpeed + b.phase) * 0.35;
                
                const halfW = getFlaskHalfWidth(b.y) - b.r - 3;
                // Clip position
                if (b.x < cx - halfW) b.x = cx - halfW;
                if (b.x > cx + halfW) b.x = cx + halfW;
                
                const waveAtX = Math.sin(time * 0.04 + b.x * 0.03 + mouseOffsetX * 0.01) * 4;
                if (b.y < liquidLevel + waveAtX) {
                    // Bubble pops and creates steam
                    if (Math.random() < 0.3) {
                        steamParticles.push({
                            x: b.x,
                            y: b.y,
                            vx: (Math.random() - 0.5) * 0.4,
                            vy: -(Math.random() * 0.8 + 0.8),
                            r: Math.random() * 3 + 1,
                            alpha: 0.8
                        });
                    }
                    b.y = flaskBottom - 5 - Math.random() * 10;
                    b.x = cx - getFlaskHalfWidth(b.y) + Math.random() * (getFlaskHalfWidth(b.y) * 2);
                }
                
                ctx.beginPath();
                ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
                ctx.fill();
            });

            // ==========================================
            // STEAM PARTICLES OUT OF FLASK
            // ==========================================
            steamParticles.forEach((sp, idx) => {
                sp.y += sp.vy;
                sp.x += sp.vx;
                sp.alpha -= 0.008;
                
                // Contain in neck
                if (sp.y > flaskTop && sp.y < 220) {
                    if (sp.x < cx - 18) sp.x = cx - 18;
                    if (sp.x > cx + 18) sp.x = cx + 18;
                }
                
                if (sp.alpha <= 0) {
                    steamParticles.splice(idx, 1);
                    return;
                }
                
                ctx.beginPath();
                ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(6, 182, 212, ${sp.alpha})`;
                ctx.fill();
            });

            // ==========================================
            // GLASS BODY
            // ==========================================
            ctx.beginPath();
            // Flared neck top
            ctx.moveTo(cx - 27, flaskTop);
            ctx.lineTo(cx + 27, flaskTop);
            ctx.arc(cx, flaskTop, 27, 0, Math.PI, true); // Rim
            
            // Neck sides
            ctx.moveTo(cx - 24, flaskTop);
            ctx.lineTo(cx - 24, 220);
            
            // Flared body
            ctx.lineTo(cx - baseWidth/2, flaskBottom);
            
            // Bottom curve
            ctx.quadraticCurveTo(cx, flaskBottom + 12, cx + baseWidth/2, flaskBottom);
            
            // Right body
            ctx.lineTo(cx + 24, 220);
            ctx.lineTo(cx + 24, flaskTop);
            
            const glassGrad = ctx.createLinearGradient(cx - baseWidth/2, flaskTop, cx + baseWidth/2, flaskBottom);
            glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
            glassGrad.addColorStop(0.3, 'rgba(219, 234, 254, 0.35)');
            glassGrad.addColorStop(0.7, 'rgba(147, 197, 253, 0.15)');
            glassGrad.addColorStop(1, 'rgba(255, 255, 255, 0.5)');
            
            ctx.strokeStyle = glassGrad;
            ctx.lineWidth = 6;
            ctx.stroke();
            
            // Highlight reflections on glass
            ctx.beginPath();
            ctx.moveTo(cx - baseWidth/2 + 15, flaskBottom - 10);
            ctx.lineTo(cx - 22, 225);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.lineWidth = 2.5;
            ctx.stroke();

            ctx.restore();
        };

        const drawElectrons = (time) => {
            const cx = 250;
            const cy = 260;
            
            // Orbit parameters
            const orbits = [
                { rx: 215, ry: 75, rot: -30 * Math.PI / 180, speed: 0.015, color: '#3b82f6' },
                { rx: 235, ry: 55, rot: 40 * Math.PI / 180, speed: -0.011, color: '#06b6d4' }
            ];
            
            orbits.forEach(orbit => {
                ctx.save();
                ctx.translate(cx, cy);
                ctx.rotate(orbit.rot);
                
                // Draw dashed ellipse path
                ctx.beginPath();
                ctx.ellipse(0, 0, orbit.rx, orbit.ry, 0, 0, Math.PI * 2);
                ctx.strokeStyle = 'rgba(147, 197, 253, 0.12)';
                ctx.setLineDash([6, 12]);
                ctx.lineWidth = 1.8;
                ctx.stroke();
                
                // Calculate electron position
                const angle = time * orbit.speed;
                const ex = orbit.rx * Math.cos(angle);
                const ey = orbit.ry * Math.sin(angle);
                
                // Glow tail
                ctx.beginPath();
                ctx.ellipse(0, 0, orbit.rx, orbit.ry, 0, angle - 0.4, angle);
                ctx.strokeStyle = orbit.color;
                ctx.lineWidth = 2.5;
                ctx.setLineDash([]);
                ctx.stroke();
                
                // Electron particle glow
                const glow = ctx.createRadialGradient(ex, ey, 0, ex, ey, 9);
                glow.addColorStop(0, '#ffffff');
                glow.addColorStop(0.4, orbit.color);
                glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
                
                ctx.beginPath();
                ctx.arc(ex, ey, 9, 0, Math.PI * 2);
                ctx.fillStyle = glow;
                ctx.fill();
                
                ctx.restore();
            });
        };

        const renderHero = () => {
            if (!isPageVisible) {
                requestAnimationFrame(renderHero);
                return;
            }
            ctx.clearRect(0, 0, size, size);
            
            // Mouse smoothing lag
            mouse.x += (mouse.targetX - mouse.x) * 0.08;
            mouse.y += (mouse.targetY - mouse.y) * 0.08;
            const mouseOffsetX = mouse.x - 250;
            const mouseOffsetY = mouse.y - 250;
            
            // 1. Draw Orbit paths and floating electrons
            drawElectrons(time);
            
            // 2. Draw 3D chemistry molecules (with mouse reactions)
            render3DMolecule(molLeft, time, mouseOffsetX, mouseOffsetY);
            render3DMolecule(molRight, time, mouseOffsetX, mouseOffsetY);
            
            // 3. Draw Flask container with waving fluid + bubble reaction
            drawGlassware(time, mouseOffsetX, mouseOffsetY);
            
            time++;
            requestAnimationFrame(renderHero);
        };
        
        // Luôn chạy animation hero — đây là điểm nhấn chính của trang
        renderHero();
    }
});
