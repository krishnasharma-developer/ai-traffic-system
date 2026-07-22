/* ==========================================================================
   TRAFFIX AI - INTERACTIVE JAVASCRIPT ENGINE (JHANSI CITY SIMULATION)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. INITIALIZATION & LOADING SCREEN
    // ----------------------------------------------------------------------
    const loader = document.getElementById('loading-screen');
    const loaderProgress = document.getElementById('loader-progress');
    let loadPercent = 0;

    const loaderInterval = setInterval(() => {
        loadPercent += Math.floor(Math.random() * 25) + 15;
        if (loadPercent > 100) loadPercent = 100;
        if (loaderProgress) loaderProgress.style.width = loadPercent + '%';

        if (loadPercent >= 100) {
            clearInterval(loaderInterval);
            setTimeout(() => {
                if (loader) loader.classList.add('hidden');
                initStatsCounter();
            }, 400);
        }
    }, 100);

    // ----------------------------------------------------------------------
    // 2. STICKY NAVBAR & MOBILE MENU TOGGLE
    // ----------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        highlightActiveNavLink();
        toggleBackToTopButton();
    });

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        });
    });

    function highlightActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (correspondingLink) correspondingLink.classList.add('active');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 3. THEME TOGGLE (DARK / LIGHT)
    // ----------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const isLight = document.body.classList.contains('light-theme');
            themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            showToast(isLight ? 'Switched to Light Theme' : 'Switched to Dark Cyber Theme', 'info');
        });
    }

    // ----------------------------------------------------------------------
    // 4. HERO CANVAS ANIMATION (PARTICLE NETWORK)
    // ----------------------------------------------------------------------
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const particleCount = 45;

        function resizeCanvas() {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.8;
                this.vy = (Math.random() - 0.5) * 0.8;
                this.radius = Math.random() * 2 + 1;
                this.color = Math.random() > 0.5 ? '#06b6d4' : '#3b82f6';
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 8;
                ctx.shadowColor = this.color;
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animateCanvas() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(6, 182, 212, ${0.15 - dist / 800})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateCanvas);
        }
        animateCanvas();
    }

    // ----------------------------------------------------------------------
    // 5. HERO STATS COUNTER ANIMATION
    // ----------------------------------------------------------------------
    function initStatsCounter() {
        const statValues = document.querySelectorAll('.stat-value');
        statValues.forEach(stat => {
            const target = parseFloat(stat.getAttribute('data-count'));
            const isPercent = stat.innerText.includes('%');
            const isM = stat.innerText.includes('M');
            let current = 0;
            const step = target / 40;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                if (isPercent) stat.innerText = current.toFixed(1) + '%';
                else if (isM) stat.innerText = current.toFixed(1) + 'M';
                else stat.innerText = Math.round(current);
            }, 30);
        });
    }

    // ----------------------------------------------------------------------
    // 6. AI PREDICTION DASHBOARD & CHART.JS ENGINE
    // ----------------------------------------------------------------------
    let densityChart, speedChart;

    function initCharts() {
        const ctxDensity = document.getElementById('densityChart');
        const ctxSpeed = document.getElementById('speedChart');

        if (ctxDensity) {
            densityChart = new Chart(ctxDensity, {
                type: 'line',
                data: {
                    labels: ['12:30', '12:31', '12:32', '12:33', '12:34', '12:35'],
                    datasets: [
                        {
                            label: 'Actual Density (%)',
                            data: [45, 52, 68, 74, 82, 70],
                            borderColor: '#06b6d4',
                            backgroundColor: 'rgba(6, 182, 212, 0.15)',
                            fill: true,
                            tension: 0.4
                        },
                        {
                            label: 'AI Forecast (%)',
                            data: [42, 50, 65, 78, 80, 65],
                            borderColor: '#8b5cf6',
                            borderDash: [5, 5],
                            fill: false,
                            tension: 0.4
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { labels: { color: '#94a3b8', font: { family: 'Outfit' } } }
                    },
                    scales: {
                        x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748b' } },
                        y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748b' }, min: 0, max: 100 }
                    }
                }
            });
        }

        if (ctxSpeed) {
            speedChart = new Chart(ctxSpeed, {
                type: 'bar',
                data: {
                    labels: ['Elite Chauraha', 'Sipri Bazaar', 'Medical College', 'Railway Station'],
                    datasets: [{
                        label: 'Average Speed (km/h)',
                        data: [24, 18, 52, 32],
                        backgroundColor: ['#3b82f6', '#ef4444', '#10b981', '#06b6d4'],
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { grid: { display: false }, ticks: { color: '#64748b' } },
                        y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748b' }, min: 0, max: 80 }
                    }
                }
            });
        }
    }
    initCharts();

    // Continuous Live Updates every 3 Seconds
    setInterval(() => {
        updateDashboardData();
    }, 3000);

    function updateDashboardData() {
        const roadA = Math.floor(Math.random() * 30) + 45; // 45-75%
        const roadB = Math.floor(Math.random() * 25) + 70; // 70-95%
        const roadC = Math.floor(Math.random() * 25) + 15; // 15-40%
        const roadD = Math.floor(Math.random() * 25) + 35; // 35-60%

        updateRoadDensityItem('a', roadA, Math.floor(roadA * 0.75));
        updateRoadDensityItem('b', roadB, Math.floor(roadB * 0.95));
        updateRoadDensityItem('c', roadC, Math.floor(roadC * 0.5));
        updateRoadDensityItem('d', roadD, Math.floor(roadD * 0.7));

        const totalVehicles = Math.floor((roadA + roadB + roadC + roadD) * 1.8);
        const avgSpeed = (100 - (roadA + roadB + roadC + roadD) / 4) * 0.65;
        const waitTime = ((roadA + roadB + roadC + roadD) / 4) * 0.35;

        const totalEl = document.getElementById('dash-total-vehicles');
        const speedEl = document.getElementById('dash-avg-speed');
        const waitEl = document.getElementById('dash-wait-time');

        if (totalEl) totalEl.innerText = totalVehicles;
        if (speedEl) speedEl.innerHTML = `${avgSpeed.toFixed(1)} <span class="unit">km/h</span>`;
        if (waitEl) waitEl.innerHTML = `${waitTime.toFixed(1)} <span class="unit">sec</span>`;

        // Update Charts
        if (densityChart) {
            const now = new Date();
            const timeStr = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
            densityChart.data.labels.shift();
            densityChart.data.labels.push(timeStr);

            densityChart.data.datasets[0].data.shift();
            densityChart.data.datasets[0].data.push(Math.round((roadA + roadB + roadC + roadD) / 4));

            densityChart.data.datasets[1].data.shift();
            densityChart.data.datasets[1].data.push(Math.round((roadA + roadB + roadC + roadD) / 4) + (Math.random() * 6 - 3));

            densityChart.update('none');
        }

        if (speedChart) {
            speedChart.data.datasets[0].data = [
                Math.round(80 - roadA * 0.6),
                Math.round(80 - roadB * 0.6),
                Math.round(80 - roadC * 0.6),
                Math.round(80 - roadD * 0.6)
            ];
            speedChart.update('none');
        }

        // Add Log to Console
        addConsoleLog(`[${new Date().toLocaleTimeString()}] AI Controller: Jhansi Grid optimized. Sipri Bazaar Green time (+${Math.floor(Math.random() * 10) + 12}s)`);
    }

    function updateRoadDensityItem(id, percent, count) {
        const bar = document.getElementById(`density-bar-${id}`);
        const val = document.getElementById(`density-val-${id}`);
        const cnt = document.getElementById(`count-${id}`);
        const status = document.getElementById(`status-${id}`);

        if (bar) bar.style.width = percent + '%';
        if (val) val.innerText = percent + '%';
        if (cnt) cnt.innerText = count;

        if (status) {
            if (percent > 75) {
                status.className = 'status-badge badge-danger';
                status.innerText = 'High Density';
            } else if (percent > 50) {
                status.className = 'status-badge badge-warning';
                status.innerText = 'Moderate';
            } else {
                status.className = 'status-badge badge-success';
                status.innerText = 'Smooth';
            }
        }
    }

    function addConsoleLog(msg) {
        const consoleBody = document.getElementById('console-logs');
        if (!consoleBody) return;
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.innerText = msg;
        consoleBody.prepend(entry);
        if (consoleBody.children.length > 8) {
            consoleBody.removeChild(consoleBody.lastChild);
        }
    }

    // ----------------------------------------------------------------------
    // 7. LEAFLET INTERACTIVE CITY MAP - JHANSI, UTTAR PRADESH, INDIA
    // ----------------------------------------------------------------------
    const mapElement = document.getElementById('city-map');
    if (mapElement && typeof L !== 'undefined') {
        // Centered on Jhansi, Uttar Pradesh, India
        const jhansiLat = 25.4484;
        const jhansiLng = 78.5685;
        const map = L.map('city-map', { zoomControl: true }).setView([jhansiLat, jhansiLng], 13.5);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; CARTO',
            maxZoom: 19
        }).addTo(map);

        const jhansiIntersections = [
            {
                id: 1,
                name: 'Elite Chauraha',
                lat: 25.4484,
                lng: 78.5685,
                status: 'Yellow',
                count: 78,
                speed: '24 km/h',
                delay: '35s',
                level: 'High Density',
                recommendation: 'Extend Green signal duration by +15s on North approach corridor.'
            },
            {
                id: 2,
                name: 'Sipri Bazaar',
                lat: 25.4550,
                lng: 78.5520,
                status: 'Red',
                count: 94,
                speed: '18 km/h',
                delay: '48s',
                level: 'Severe Bottleneck',
                recommendation: 'Enable Green Wave corridor towards Railway Station to relieve local market congestion.'
            },
            {
                id: 3,
                name: 'Medical College Chauraha',
                lat: 25.4320,
                lng: 78.5810,
                status: 'Green',
                count: 36,
                speed: '52 km/h',
                delay: '12s',
                level: 'Smooth Flow',
                recommendation: 'Maintain regular adaptive timing. Keep emergency corridor override ready for hospital route.'
            },
            {
                id: 4,
                name: 'Jhansi Railway Station',
                lat: 25.4410,
                lng: 78.5600,
                status: 'Green',
                count: 65,
                speed: '32 km/h',
                delay: '22s',
                level: 'Moderate',
                recommendation: 'Adjust signal allocation dynamically to sync with train arrival schedules (+10s Green).'
            }
        ];

        // Auto selection default to first intersection
        showJhansiIntersectionInfo(jhansiIntersections[0]);

        jhansiIntersections.forEach(node => {
            const markerColor = node.status === 'Green' ? '#10b981' : (node.status === 'Yellow' ? '#f59e0b' : '#ef4444');
            const marker = L.circleMarker([node.lat, node.lng], {
                radius: 14,
                fillColor: markerColor,
                color: '#ffffff',
                weight: 3,
                opacity: 1,
                fillOpacity: 0.95
            }).addTo(map);

            const popupContent = `
                <div style="font-family: 'Outfit', sans-serif; min-width: 200px;">
                    <h3 style="margin:0 0 6px 0; color:#0f172a; font-size:1.05rem;">${node.name}</h3>
                    <p style="margin:2px 0; font-size:0.85rem;"><strong>Congestion:</strong> <span style="color:${markerColor}; font-weight:700;">${node.level}</span></p>
                    <p style="margin:2px 0; font-size:0.85rem;"><strong>Vehicle Count:</strong> ${node.count} Vehicles</p>
                    <p style="margin:2px 0; font-size:0.85rem;"><strong>Avg Speed:</strong> ${node.speed}</p>
                    <p style="margin:2px 0; font-size:0.85rem;"><strong>Avg Wait Time:</strong> ${node.delay}</p>
                    <hr style="margin:8px 0; border:none; border-top:1px solid #cbd5e1;">
                    <p style="margin:2px 0; font-size:0.78rem; color:#475569;"><strong>AI Signal Rec:</strong> ${node.recommendation}</p>
                </div>
            `;
            marker.bindPopup(popupContent);

            marker.on('click', () => {
                showJhansiIntersectionInfo(node);
            });
        });

        function showJhansiIntersectionInfo(node) {
            const infoBox = document.getElementById('map-intersection-info');
            if (!infoBox) return;

            const badgeColorClass = node.status === 'Green' ? 'text-success' : (node.status === 'Yellow' ? 'text-warning' : 'text-danger');

            infoBox.innerHTML = `
                <div class="intersection-detail-box">
                    <h4><i class="fa-solid fa-location-dot text-cyan"></i> ${node.name}</h4>
                    <div class="detail-row">
                        <span>Current Signal:</span>
                        <strong class="${badgeColorClass}">${node.status} Signal</strong>
                    </div>
                    <div class="detail-row">
                        <span>Simulated Vehicle Count:</span>
                        <strong>${node.count} Vehicles</strong>
                    </div>
                    <div class="detail-row">
                        <span>Congestion Status:</span>
                        <strong>${node.level}</strong>
                    </div>
                    <div class="detail-row">
                        <span>Average Vehicle Speed:</span>
                        <strong class="text-cyan">${node.speed}</strong>
                    </div>
                    <div class="detail-row">
                        <span>Estimated Wait Time:</span>
                        <strong>${node.delay}</strong>
                    </div>
                    <div class="detail-row" style="flex-direction:column; gap:4px; align-items:flex-start;">
                        <span style="font-size:0.8rem; color:var(--text-muted);">AI Signal Recommendation:</span>
                        <p style="font-size:0.85rem; color:var(--cyan); margin:0; line-height:1.4;">${node.recommendation}</p>
                    </div>
                    <button class="btn btn-primary btn-sm glow-btn" id="map-override-btn" style="margin-top:12px;">
                        <i class="fa-solid fa-microchip"></i> Execute AI Signal Optimization
                    </button>
                </div>
            `;

            document.getElementById('map-override-btn')?.addEventListener('click', () => {
                showToast(`AI Optimization Applied for ${node.name} (Jhansi Grid)`, 'success');
            });
        }
    }

    // ----------------------------------------------------------------------
    // 8. SMART SIGNAL SIMULATION ENGINE
    // ----------------------------------------------------------------------
    const simStartBtn = document.getElementById('sim-start-btn');
    const simPauseBtn = document.getElementById('sim-pause-btn');
    const simResetBtn = document.getElementById('sim-reset-btn');
    const simSurgeBtn = document.getElementById('sim-surge-btn');
    const stage = document.getElementById('intersection-stage');
    const aiBannerMsg = document.getElementById('ai-banner-msg');

    let simRunning = true;
    let simTimerVal = 12;
    let currentGreenAxis = 'NS'; // NS or EW

    function updateSimulationSignals() {
        const timerN = document.getElementById('timer-north');
        const timerS = document.getElementById('timer-south');
        const timerW = document.getElementById('timer-west');
        const timerE = document.getElementById('timer-east');

        const sigN = document.getElementById('sig-north');
        const sigS = document.getElementById('sig-south');
        const sigW = document.getElementById('sig-west');
        const sigE = document.getElementById('sig-east');

        if (currentGreenAxis === 'NS') {
            setSignalState(sigN, 'green');
            setSignalState(sigS, 'green');
            setSignalState(sigW, 'red');
            setSignalState(sigE, 'red');
            if (timerN) timerN.innerText = `${simTimerVal}s`;
            if (timerS) timerS.innerText = `${simTimerVal}s`;
            if (timerW) timerW.innerText = '0s';
            if (timerE) timerE.innerText = '0s';
        } else {
            setSignalState(sigN, 'red');
            setSignalState(sigS, 'red');
            setSignalState(sigW, 'green');
            setSignalState(sigE, 'green');
            if (timerN) timerN.innerText = '0s';
            if (timerS) timerS.innerText = '0s';
            if (timerW) timerW.innerText = `${simTimerVal}s`;
            if (timerE) timerE.innerText = `${simTimerVal}s`;
        }
    }

    function setSignalState(el, state) {
        if (!el) return;
        const lights = el.querySelectorAll('.light');
        lights.forEach(l => l.classList.remove('active'));
        if (state === 'red') el.querySelector('.light.red')?.classList.add('active');
        if (state === 'yellow') el.querySelector('.light.yellow')?.classList.add('active');
        if (state === 'green') el.querySelector('.light.green')?.classList.add('active');
    }

    const simClock = setInterval(() => {
        if (!simRunning) return;
        simTimerVal--;
        if (simTimerVal <= 0) {
            currentGreenAxis = currentGreenAxis === 'NS' ? 'EW' : 'NS';
            simTimerVal = 18;
        }
        updateSimulationSignals();
    }, 1000);

    // Car Generator
    function spawnCar(direction) {
        if (!stage || !simRunning) return;
        const car = document.createElement('div');
        car.className = 'sim-car';

        if (direction === 'north') {
            car.classList.add('car-vertical');
            car.style.left = 'calc(50% - 25px)';
            car.style.top = '0px';
            stage.appendChild(car);
            animateCar(car, 'top', 0, 440);
        } else if (direction === 'south') {
            car.classList.add('car-vertical');
            car.style.left = 'calc(50% + 10px)';
            car.style.top = '440px';
            stage.appendChild(car);
            animateCar(car, 'top', 440, 0);
        } else if (direction === 'west') {
            car.style.top = 'calc(50% + 10px)';
            car.style.left = '0px';
            stage.appendChild(car);
            animateCar(car, 'left', 0, 800);
        } else if (direction === 'east') {
            car.style.top = 'calc(50% - 25px)';
            car.style.left = '800px';
            stage.appendChild(car);
            animateCar(car, 'left', 800, 0);
        }
    }

    function animateCar(carEl, axis, start, end) {
        let pos = start;
        const speed = start < end ? 3 : -3;
        const anim = setInterval(() => {
            if (!simRunning) return;
            pos += speed;
            carEl.style[axis] = pos + 'px';
            if ((speed > 0 && pos >= end) || (speed < 0 && pos <= end)) {
                clearInterval(anim);
                carEl.remove();
            }
        }, 30);
    }

    // Auto Spawner Loop
    setInterval(() => {
        if (simRunning) {
            const dirs = ['north', 'south', 'west', 'east'];
            const randomDir = dirs[Math.floor(Math.random() * dirs.length)];
            spawnCar(randomDir);
        }
    }, 1200);

    // Controls
    if (simStartBtn) simStartBtn.addEventListener('click', () => { simRunning = true; showToast('Simulation Resumed', 'info'); });
    if (simPauseBtn) simPauseBtn.addEventListener('click', () => { simRunning = false; showToast('Simulation Paused', 'warning'); });
    if (simResetBtn) simResetBtn.addEventListener('click', () => {
        simRunning = true;
        simTimerVal = 12;
        currentGreenAxis = 'NS';
        document.querySelectorAll('.sim-car').forEach(c => c.remove());
        showToast('Simulation Reset to Baseline', 'info');
    });

    if (simSurgeBtn) {
        simSurgeBtn.addEventListener('click', () => {
            currentGreenAxis = 'NS';
            simTimerVal += 18;
            updateSimulationSignals();
            for (let i = 0; i < 6; i++) {
                setTimeout(() => spawnCar('north'), i * 300);
                setTimeout(() => spawnCar('south'), i * 300);
            }
            if (aiBannerMsg) {
                aiBannerMsg.innerHTML = `Traffic surge detected on North-South corridor. AI extended Green Time by <strong>+18 seconds</strong>!`;
            }
            showToast('AI Adaptive Control triggered! Green phase extended by +18s.', 'success');
        });
    }

    // ----------------------------------------------------------------------
    // 9. FEEDBACK FORM VALIDATION & TOAST SYSTEM
    // ----------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('contact-name');
            const emailInput = document.getElementById('contact-email');
            const msgInput = document.getElementById('contact-message');

            let isValid = true;

            if (!nameInput.value.trim()) {
                showFieldError(nameInput, 'name-error');
                isValid = false;
            } else {
                clearFieldError(nameInput, 'name-error');
            }

            if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
                showFieldError(emailInput, 'email-error');
                isValid = false;
            } else {
                clearFieldError(emailInput, 'email-error');
            }

            if (!msgInput.value.trim()) {
                showFieldError(msgInput, 'message-error');
                isValid = false;
            } else {
                clearFieldError(msgInput, 'message-error');
            }

            if (isValid) {
                showToast('Thank you! Your feedback has been submitted successfully.', 'success');
                contactForm.reset();
            }
        });
    }

    function showFieldError(input, errorId) {
        const group = input.closest('.form-group');
        if (group) group.classList.add('has-error');
    }

    function clearFieldError(input, errorId) {
        const group = input.closest('.form-group');
        if (group) group.classList.remove('has-error');
    }

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        let iconClass = 'fa-solid fa-circle-info';
        if (type === 'success') iconClass = 'fa-solid fa-circle-check';
        if (type === 'warning') iconClass = 'fa-solid fa-triangle-exclamation';

        toast.innerHTML = `<i class="${iconClass}"></i> <span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // ----------------------------------------------------------------------
    // 10. BACK TO TOP BUTTON
    // ----------------------------------------------------------------------
    const backToTopBtn = document.getElementById('back-to-top');

    function toggleBackToTopButton() {
        if (backToTopBtn) {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    }

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
