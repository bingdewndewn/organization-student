function initAOSOnce() {
    if (!window.AOS || document.documentElement.dataset.aosInitialized) return;

    AOS.init({
        duration: 800,
        once: true,
        offset: 50,
    });
    document.documentElement.dataset.aosInitialized = 'true';
}

document.addEventListener('DOMContentLoaded', function() {
    initAOSOnce();

    initAnimatedImages();

    initHeaderScroll();

    initDownloadButtons();

    document.addEventListener('allComponentsLoaded', function() {
        // 组件加载完成后的回调
    });
});

/* 下载按钮交互：4秒加载动画 → 启动下载 → 显示成功提示 */
function initDownloadButtons() {
    const downloadBtns = document.querySelectorAll('.download-btn');
    if (downloadBtns.length === 0) return;

    downloadBtns.forEach(btn => {
        // 标记为弹窗模式的按钮（如 notice-detail-3/4）由页面自定义脚本处理
        if (btn.dataset.modalOnly === 'true') return;

        btn.addEventListener('click', function() {
            if (btn.dataset.loading === '1') return;
            btn.dataset.loading = '1';
            btn.style.opacity = '0.6';
            btn.style.pointerEvents = 'none';

            const container = btn.closest('.notice-detail-download');
            if (!container) return;

            // 清空旧状态
            let statusEl = container.querySelector('.download-status');
            if (!statusEl) {
                statusEl = document.createElement('div');
                statusEl.className = 'download-status';
                container.appendChild(statusEl);
            }
            statusEl.innerHTML =
                '<div class="loading-wave">' +
                    '<div class="loading-bar"></div>' +
                    '<div class="loading-bar"></div>' +
                    '<div class="loading-bar"></div>' +
                    '<div class="loading-bar"></div>' +
                '</div>' +
                '<p class="loading-text">正在连接请稍后</p>';

            // 4秒后启动下载并显示成功
            setTimeout(() => {
                // 使用 fetch + Blob 强制下载（避免浏览器打开 PDF）
                const fileUrl = btn.dataset.file || 'documents/手册封面设计.pdf';
                fetch(fileUrl)
                    .then(response => response.blob())
                    .then(blob => {
                        const blobUrl = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = blobUrl;
                        a.download = '手册封面设计.pdf';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
                    })
                    .catch(() => {
                        // fetch 失败时回退到普通 a.download
                        const a = document.createElement('a');
                        a.href = fileUrl;
                        a.download = '手册封面设计.pdf';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                    });

                // 显示成功提示
                statusEl.innerHTML =
                    '<div class="download-success show">' +
                        '<span class="success-check">' +
                            '<svg viewBox="0 0 24 24"><polyline points="4,12 10,18 20,6"></polyline></svg>' +
                        '</span>' +
                        '<span class="success-text">下载已经开始</span>' +
                    '</div>';

                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';
                btn.dataset.loading = '0';
            }, 4000);
        });
    });
}

/* 图片悬停的呼吸/3D 倾斜效果（沿用自原站） */
function initAnimatedImages() {
    document.querySelectorAll('.animated-image img').forEach(img => {
        const container = img.closest('.animated-image');
        if (!container) return;

        const maxRotateX = 10;
        const maxRotateY = 15;

        let breatheTimer = null;

        let currentRotateX = 0;
        let currentRotateY = 0;

        function startBreatheEffect() {
            if (breatheTimer) return;

            let phase = 0;
            breatheTimer = setInterval(() => {
                const scale = 1.02 + Math.sin(phase) * 0.015;

                img.style.transform = `scale(${scale}) perspective(1000px) rotateY(${currentRotateY}deg) rotateX(${currentRotateX}deg)`;

                phase += 0.05;
            }, 30);
        }

        function stopBreatheEffect() {
            if (breatheTimer) {
                clearInterval(breatheTimer);
                breatheTimer = null;
            }
        }

        container.addEventListener('mousemove', function(e) {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;

            currentRotateY = (x - 0.5) * 2 * maxRotateY;
            currentRotateX = (y - 0.5) * -2 * maxRotateX;
        });

        container.addEventListener('mouseleave', function() {
            stopBreatheEffect();
            currentRotateX = 0;
            currentRotateY = 0;
            img.style.transform = 'scale(1) perspective(1000px)';
        });

        container.addEventListener('mouseenter', function() {
            img.style.transition = 'transform 0.2s ease-out';
            startBreatheEffect();
        });

        img.addEventListener('mousedown', function() {
            stopBreatheEffect();
            img.style.transform = `scale(0.98) perspective(1000px) rotateY(${currentRotateY}deg) rotateX(${currentRotateX}deg) translateZ(-10px)`;
        });

        document.addEventListener('mouseup', function(event) {
            if (container.matches(':hover')) {
                if (event.target === img || img.contains(event.target)) {
                    img.style.transition = 'transform 0.15s cubic-bezier(0.34, 1.2, 0.64, 1)';

                    setTimeout(() => {
                        startBreatheEffect();
                    }, 150);
                }
            }
        });
    });
}

function initHeaderScroll() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    const updateHeaderState = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;

        ticking = true;
        requestAnimationFrame(() => {
            updateHeaderState();
            ticking = false;
        });
    }, { passive: true });

    updateHeaderState();
}

function initScrollProgressIndicator() {
    const scrollProgressContainer = document.getElementById('scrollProgressContainer');
    if (!scrollProgressContainer) return;

    const scrollProgressCircle = document.querySelector('.scroll-progress-circle-fill');
    const scrollProgressPercentage = document.querySelector('.scroll-progress-percentage');

    if (!scrollProgressCircle || !scrollProgressPercentage) return;

    window.addEventListener('scroll', function() {
        updateScrollProgress();
    }, { passive: true });

    scrollProgressContainer.addEventListener('click', function() {
        this.classList.add('clicked');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        setTimeout(() => {
            this.classList.remove('clicked');
        }, 500);
    });

    updateScrollProgress();

    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercentage = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

        const perimeter = Math.PI * 2 * 45;
        const strokeDashoffset = perimeter * (1 - scrollPercentage / 100);
        scrollProgressCircle.style.strokeDashoffset = strokeDashoffset;

        scrollProgressPercentage.textContent = `${Math.round(scrollPercentage)}%`;

        if (scrollTop > 300) {
            scrollProgressContainer.style.opacity = '1';
            scrollProgressContainer.style.transform = 'scale(1)';
            scrollProgressContainer.style.pointerEvents = 'auto';
        } else {
            scrollProgressContainer.style.opacity = '0';
            scrollProgressContainer.style.transform = 'scale(0.8)';
            scrollProgressContainer.style.pointerEvents = 'none';
        }
    }
}
