class SiteNavigation {
    constructor() {
        this.currentPage = this.getCurrentPage();
        this.lastScrollY = 0;
        this.ticking = false;
        this.init();
    }

    getCurrentPage() {
        const path = window.location.pathname;
        const filename = path.split('/').pop() || 'index.html';
        return filename.replace('.html', '') || 'index';
    }

    getPathPrefix() {
        // 当前目录即根目录，所有页面同层级
        return '';
    }

    generateNavigation() {
        const prefix = this.getPathPrefix();
        const links = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.NAV_LINKS) ? SITE_CONFIG.NAV_LINKS : [];
        const siteName = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.SITE_NAME) ? SITE_CONFIG.SITE_NAME : '团委秘书处';

        const linksHtml = links.map(link => `
            <li><a href="${prefix}${link.url}"${this.currentPage === link.page ? ' class="active"' : ''}>${link.name}</a></li>
        `).join('');

        const showCta = this.currentPage !== 'intent';
        const showNotice = this.currentPage !== 'notice' && !this.currentPage.startsWith('notice-');

        const actionsHtml = (showCta || showNotice) ? `
                <div class="nav-actions">
                    ${showNotice ? `
                    <a href="${prefix}notice.html" class="btn-secondary nav-notice-btn">
                        <i class="fas fa-bullhorn"></i> 公告发布
                    </a>` : ''}
                    ${showCta ? `
                    <a href="${prefix}intent.html" class="btn-primary nav-cta-btn">
                        <i class="fas fa-hand-holding-heart"></i> 意向收集
                    </a>` : ''}
                </div>` : '';

        return `
        <header class="main-header" id="main-header">
            <nav class="container">
                <a href="${prefix}index.html" class="logo">
                    <img src="团秘.jpg" class="logo-img" alt="Logo"> ${siteName}
                </a>
                <ul class="nav-links">
                    ${linksHtml}
                </ul>
                ${actionsHtml}
            </nav>
        </header>`;
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.render());
        } else {
            this.render();
        }
    }

    render() {
        let navContainer = document.querySelector('.main-header');

        if (!navContainer) {
            navContainer = document.createElement('div');
            document.body.insertBefore(navContainer, document.body.firstChild);
        }

        navContainer.outerHTML = this.generateNavigation();

        this.initializeInteractions();
    }

    initializeInteractions() {
        this.initializeScrollBehavior();
    }

    initializeScrollBehavior() {
        const isMobile = () => window.innerWidth <= 900;

        const handleScroll = () => {
            if (!isMobile()) return;

            if (!this.ticking) {
                requestAnimationFrame(() => {
                    this.updateNavVisibility();
                    this.ticking = false;
                });
                this.ticking = true;
            }
        };

        const handleResize = () => {
            const header = document.getElementById('main-header');
            if (!header) return;

            if (!isMobile()) {
                header.classList.remove('nav-hidden');
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize);

        handleResize();
    }

    updateNavVisibility() {
        const header = document.getElementById('main-header');
        if (!header) return;

        const currentScrollY = window.scrollY;
        const scrollThreshold = 100;

        if (currentScrollY <= scrollThreshold) {
            header.classList.remove('nav-hidden');
        } else {
            if (currentScrollY > this.lastScrollY) {
                header.classList.add('nav-hidden');
            } else {
                header.classList.remove('nav-hidden');
            }
        }

        this.lastScrollY = currentScrollY;
    }
}

new SiteNavigation();
